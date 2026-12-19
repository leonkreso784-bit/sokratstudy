// Licence notices for the libraries named on the about screen. Copyright lines and the licence text are copied from
// each package's LICENSE file in node_modules on 18 Nov 2026 (the three MIT texts and htmlparser2's are the same permission text).
export interface Licence { name: string; version: string; licence: 'MIT'; copyright: string }

export const LICENCES: Licence[] = [
  { name: 'ts-fsrs', version: '6.0.0', licence: 'MIT', copyright: 'Copyright (c) 2026 Open Spaced Repetition' },
  { name: 'htmlparser2', version: '12.0.0', licence: 'MIT', copyright: 'Copyright 2010, 2011, Chris Winberry <chris@winberry.net>. All rights reserved.' },
  { name: 'Expo', version: '58.0.23', licence: 'MIT', copyright: 'Copyright (c) 2015-present 650 Industries, Inc. (aka Expo)' },
  { name: 'React', version: '19.3.0', licence: 'MIT', copyright: 'Copyright (c) Meta Platforms, Inc. and affiliates.' },
  { name: 'React Native', version: '0.88.1', licence: 'MIT', copyright: 'Copyright (c) Meta Platforms, Inc. and affiliates.' },
  { name: 'react-native-webview', version: '14.0.1', licence: 'MIT', copyright: 'Copyright (c) 2015-present, Facebook, Inc.' },
];

export const MIT_TEXT =
  'Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions: The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software. THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.';
