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
        1: '#B4232C',
        2: '#155C2F',
        3: '#8E1B22',
        soft: '#FCE8E8'
      },
      bg: '#FAF9F6',
      bgAlt: '#F1F0EC',
      bgElv: 'rgba(255, 255, 255, 0.85)',
      text: {
        1: '#1C1F1D',
        2: '#424A45',
        3: '#6B746E'
      },
      button: {
        brand: {
          bg: '#155C2F',
          border: '#0E3B1F',
          text: '#ffffff',
          hoverBorder: '#0E3B1F',
          hoverText: '#ffffff',
          hoverBg: '#114A26',
          activeBorder: '#0A2E17',
          activeText: '#ffffff',
          activeBg: '#0E3B1F'
        },
        alt: {
          bg: '#484848',
          text: '#f0eeee',
          hoverBg: '#484848',
          hoverText: '#f0eeee'
        }
      },
      customBlock: {
        info: {
          bg: '#E8F3EC',
          border: '#155C2F',
          text: '#14532D',
          textDeep: '#0E3B1F'
        },
        tip: {
          bg: '#D8F8E4',
          border: '#447A61',
          text: '#2D6A58',
          textDeep: '#166534'
        },
        warning: {
          bg: '#FCEFC3',
          border: '#9A8034',
          text: '#9C701B',
          textDeep: '#92400e'
        },
        danger: {
          bg: '#FBE1E2',
          border: '#B3565E',
          text: '#912239',
          textDeep: '#991b1b'
        }
      },
      selection: {
        bg: '#F8D4D6'
      },
      home: {
        heroNameColor: 'transparent',
        heroNameBackground:
          '-webkit-linear-gradient(120deg, #B4232C 30%, #155C2F)',
        heroImageBackground:
          'linear-gradient(-45deg, #B4232C 50%, #155C2F 50%)',
        heroImageFilter: 'blur(44px)'
      }
    },
    dark: {
      brand: {
        1: '#38B75C',
        2: '#E0525C',
        3: '#268C43',
        soft: '#162B1E'
      },
      bg: '#141816',
      bgAlt: '#101412',
      bgElv: '#1B211E',
      text: {
        1: '#F3F5F4',
        2: '#C7D0CA',
        3: '#8E9A93'
      },
      button: {
        brand: {
          bg: '#155C2F',
          border: '#1E7A40',
          text: '#ffffff',
          hoverBorder: '#2CA03C',
          hoverText: '#ffffff',
          hoverBg: '#1B703A',
          activeBorder: '#155C2F',
          activeText: '#ffffff',
          activeBg: '#0E3B1F'
        },
        alt: {
          bg: '#484848',
          text: '#f0eeee',
          hoverBg: '#484848',
          hoverText: '#f0eeee'
        }
      },
      customBlock: {
        info: {
          bg: '#11261B',
          border: '#2CA03C',
          text: '#B8ECC8',
          textDeep: '#86EFAC'
        },
        tip: {
          bg: '#0C2A20',
          border: '#184633',
          text: '#B0EBC9',
          textDeep: '#86EFAC'
        },
        warning: {
          bg: '#3B2D08',
          border: '#9A7818',
          text: '#F9DE88',
          textDeep: '#FDE68A'
        },
        danger: {
          bg: '#3B0D12',
          border: '#9B222C',
          text: '#F8C4C8',
          textDeep: '#FCA5A5'
        }
      },
      selection: {
        bg: '#5C1A20'
      },
      home: {
        heroNameColor: 'transparent',
        heroNameBackground:
          '-webkit-linear-gradient(120deg, #F3F5F4 25%, #E0525C)',
        heroImageBackground: 'linear-gradient(-45deg, #38B75C 50%, #B4232C 50%)',
        heroImageFilter: 'blur(44px)'
      }
    }
  }
}
