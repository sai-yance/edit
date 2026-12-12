/**
 *  Copyright (c) 2025 taskylizard. Apache License 2.0.
 *
 *  Licensed under the Apache License, Version 2.0 (the "License");
 *  you may not use this file except in compliance with the License.
 *  You may obtain a copy of the License at
 *
 *  http://www.apache.org/licenses/LICENSE-2.0
 *
 *  Unless required by applicable law or agreed to in writing, software
 *  distributed under the License is distributed on an "AS IS" BASIS,
 *  WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 *  See the License for the specific language governing permissions and
 *  limitations under the License.
 */

import type { Theme } from '../types'

export const christmasTheme: Theme = {
  displayName: 'Christmas',
  preview:
    'https://raw.githubusercontent.com/fmhy/edit/refs/heads/main/docs/.vitepress/theme/themes/configs/christmas_tree.png',
  modes: {
    light: {
      brand: {
        1: '#AE2531',
        2: '#8C1B25',
        3: '#195E36',
        soft: '#FBE9EB'
      },
      bg: '#FAF9F7',
      bgAlt: '#F2F0EC',
      bgElv: 'rgba(250, 249, 247, 0.9)',
      text: {
        1: '#1D2220',
        2: '#4A544F',
        3: '#646F6A'
      },
      button: {
        brand: {
          bg: '#195E36',
          border: '#134A2A',
          text: '#FFFFFF',
          hoverBorder: '#0F3D22',
          hoverText: '#FFFFFF',
          hoverBg: '#134A2A',
          activeBorder: '#0C301B',
          activeText: '#FFFFFF',
          activeBg: '#0F3D22'
        },
        alt: {
          bg: '#EBE9E5',
          text: '#222825',
          hoverBg: '#DFDCD6',
          hoverText: '#161A18'
        }
      },
      customBlock: {
        info: {
          bg: '#EAF3F8',
          border: '#2B6E94',
          text: '#1D4E6B',
          textDeep: '#153A50'
        },
        tip: {
          bg: '#E8F4EC',
          border: '#246B43',
          text: '#184F30',
          textDeep: '#113A23'
        },
        warning: {
          bg: '#FBF3DC',
          border: '#B07D1E',
          text: '#7A5410',
          textDeep: '#5C3D0A'
        },
        danger: {
          bg: '#FCE9EB',
          border: '#B52B37',
          text: '#871C26',
          textDeep: '#6B141C'
        }
      },
      selection: {
        bg: '#F6D5D8'
      },
      home: {
        heroNameColor: 'transparent',
        heroNameBackground: 'linear-gradient(120deg, #B52330 25%, #B87A1E)',
        heroImageBackground:
          'linear-gradient(-45deg, #E87A82 50%, #78C896 50%)',
        heroImageFilter: 'blur(56px)'
      }
    },
    dark: {
      brand: {
        1: '#4CC77E',
        2: '#70DA9A',
        3: '#27854E',
        soft: '#183023'
      },
      bg: '#151817',
      bgAlt: '#111413',
      bgElv: '#1C211F',
      text: {
        1: '#EFF2F0',
        2: '#BCC5C0',
        3: '#88948E'
      },
      button: {
        brand: {
          bg: '#1B683C',
          border: '#24824C',
          text: '#F7FAF8',
          hoverBorder: '#2E995C',
          hoverText: '#FFFFFF',
          hoverBg: '#217C48',
          activeBorder: '#1B683C',
          activeText: '#F7FAF8',
          activeBg: '#15522F'
        },
        alt: {
          bg: '#232826',
          text: '#E4EAE6',
          hoverBg: '#2D3431',
          hoverText: '#F5F7F6'
        }
      },
      customBlock: {
        info: {
          bg: '#12242E',
          border: '#3B8BB8',
          text: '#C6E4F5',
          textDeep: '#93CCF0'
        },
        tip: {
          bg: '#11291D',
          border: '#2E8F57',
          text: '#C2F0D5',
          textDeep: '#8CE2B1'
        },
        warning: {
          bg: '#2B220E',
          border: '#BA8B2C',
          text: '#F7E3B0',
          textDeep: '#F2CF7E'
        },
        danger: {
          bg: '#2E1317',
          border: '#C43B47',
          text: '#FAD0D4',
          textDeep: '#F5A6AE'
        }
      },
      selection: {
        bg: '#5C1E26'
      },
      home: {
        heroNameColor: 'transparent',
        heroNameBackground: 'linear-gradient(120deg, #EC626E 20%, #F0C674)',
        heroImageBackground:
          'linear-gradient(-45deg, #C82838 50%, #228B4E 50%)',
        heroImageFilter: 'blur(56px)'
      }
    }
  }
}
