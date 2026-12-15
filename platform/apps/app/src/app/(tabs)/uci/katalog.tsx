import { useState } from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';

import { countHr, formatAge } from '@sokrat/core';

import { Card, Meta, Screen, SectionLabel, useUi } from '@/components/ui';
import { installCourse, useCatalogue, type CatalogueCourse, type Programme } from '@/lib/catalogue';
import { hr } from '@/lib/hr';
import { useCourses } from '@/lib/study';
import { useTheme } from '@/theme/use-theme';

const semesterName = (s: number | null) => (s === 1 ? 'zimski semestar' : s === 2 ? 'ljetni semestar' : null);

function groupByYear(p: Programme): { label: string; courses: CatalogueCourse[] }[] {
  const m = new Map<string, CatalogueCourse[]>();
  for (const c of p.courses) {
    const label = [`${c.year}. godina`, semesterName(c.semester)].filter(Boolean).join(', ');
    m.set(label, [...(m.get(label) ?? []), c]);
  }
  return [...m.entries()].map(([label, courses]) => ({ label, courses }));
}

export default function Katalog() {
  const ui = useUi();
  const { c, type, space, radius } = useTheme();
  const cat = useCatalogue();
  const installed = new Set(useCourses().map((x) => x.id));
  const [programme, setProgramme] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [failed, setFailed] = useState<string | null>(null);

  const add = async (id: string) => {
    if (installed.has(id)) {
      router.push({ pathname: '/uci/[courseId]', params: { courseId: id } });
      return;
    }
    setBusy(id);
    setFailed(null);
    try {
      await installCourse(id, cat.data ?? undefined);
      router.push({ pathname: '/uci/[courseId]', params: { courseId: id } });
    } catch {
      setFailed(id);
    } finally {
      setBusy(null);
    }
  };

  const programmes = cat.data?.institutions.flatMap((i) => i.programmes.map((p) => ({ inst: i, p }))) ?? [];
  const open = programmes.find((x) => x.p.id === programme);

  return (
    <Screen underHeader title="Katalog" subtitle={open ? `${open.inst.shortName} · ${open.p.name}` : 'javni predmeti, besplatno'} testID="screen-katalog">
      {!cat.data && cat.loading ? <ActivityIndicator style={{ marginTop: space.lg }} /> : null}
      {!cat.data && cat.error ? (
        <Card>
          <Text style={ui.body}>Katalog se ne može učitati. Provjeri vezu s internetom.</Text>
          <Pressable accessibilityRole="button" onPress={cat.reload} style={{ minHeight: 44, justifyContent: 'center' }}>
            <Text style={{ fontSize: type.body.size, color: c.primary }}>Pokušaj ponovno</Text>
          </Pressable>
        </Card>
      ) : null}
      {cat.data && cat.error && cat.asOf ? <Meta>Bez veze; katalog od {formatAge(cat.asOf, new Date())}.</Meta> : null}

      {cat.data && !open ? (
        <>
          {cat.data.institutions.map((i) => (
            <View key={i.id}>
              <SectionLabel>{i.name}</SectionLabel>
              <View style={{ backgroundColor: c.surface, borderRadius: radius.card, overflow: 'hidden' }}>
                {i.programmes.map((p, n) => (
                  <Pressable
                    key={p.id}
                    testID={`programme-${p.id}`}
                    accessibilityRole="button"
                    onPress={() => setProgramme(p.id)}
                    style={{ minHeight: 56, justifyContent: 'center', paddingHorizontal: space.md, paddingVertical: space.sm, borderTopWidth: n ? 1 : 0, borderTopColor: c.hairline }}>
                    <Text style={{ fontSize: type.body.size, color: c.ink }}>{p.name}</Text>
                    <Text style={{ fontSize: type.footnote.size, color: c.secondary }}>{countHr(new Set(p.courses.map((x) => x.subject)).size, ['predmet', 'predmeta', 'predmeta'])}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ))}
          <Meta style={{ marginTop: space.md }}>
            Predmete su napravili studenti za Sokrat Study.
          </Meta>
        </>
      ) : null}

      {open ? (
        <>
          <Pressable accessibilityRole="button" onPress={() => setProgramme(null)} style={{ minHeight: 44, justifyContent: 'center' }}>
            <Text style={{ fontSize: type.body.size, color: c.primary }}>Svi studiji</Text>
          </Pressable>
          {groupByYear(open.p).map((g) => (
            <View key={g.label}>
              <SectionLabel>{g.label}</SectionLabel>
              <View style={{ backgroundColor: c.surface, borderRadius: radius.card, overflow: 'hidden' }}>
                {g.courses.map((course, n) => {
                  const have = installed.has(course.id);
                  return (
                    <Pressable
                      key={course.id}
                      testID={`course-${course.id}`}
                      accessibilityRole="button"
                      accessibilityLabel={`${course.name}, ${hr.cards(course.cards)}${have ? ', dodano' : ''}`}
                      onPress={() => void add(course.id)}
                      disabled={busy !== null}
                      style={{ minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: space.sm, paddingHorizontal: space.md, paddingVertical: space.sm, borderTopWidth: n ? 1 : 0, borderTopColor: c.hairline }}>
                      <View style={{ flex: 1 }}>
                        <Text style={{ fontSize: type.body.size, color: c.ink }}>{course.name}</Text>
                        <Text style={{ fontSize: type.footnote.size, color: c.secondary }}>
                          {hr.cards(course.cards)}{failed === course.id ? ' · preuzimanje nije uspjelo, dodirni ponovno' : ''}
                        </Text>
                      </View>
                      {busy === course.id ? <ActivityIndicator /> : (
                        <Text style={{ fontSize: type.subheadline.size, color: have ? c.secondary : c.primary }}>{have ? 'Dodano' : 'Dodaj'}</Text>
                      )}
                    </Pressable>
                  );
                })}
              </View>
            </View>
          ))}
        </>
      ) : null}
    </Screen>
  );
}
