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
        1: '#C81E2B',
        2: '#166534',
        3: '#D97706',
        soft: '#FDE8E9'
      },
      bg: '#F7F3EB',
      bgAlt: '#EFE8DA',
      bgElv: 'rgba(255, 252, 246, 0.9)',
      text: {
        1: '#241916',
        2: '#4B3A33',
        3: '#786359'
      },
      button: {
        brand: {
          bg: '#C81E2B',
          border: '#991B24',
          text: '#FFFDF9',
          hoverBorder: '#14532D',
          hoverText: '#FFFDF9',
          hoverBg: '#166534',
          activeBorder: '#0F3F21',
          activeText: '#FFFDF9',
          activeBg: '#14532D'
        },
        alt: {
          bg: '#166534',
          text: '#FFFDF9',
          hoverBg: '#14532D',
          hoverText: '#FFFDF9'
        }
      },
      customBlock: {
        info: {
          bg: '#E3F1EA',
          border: '#1F7A52',
          text: '#134E36',
          textDeep: '#0D3826'
        },
        tip: {
          bg: '#E6F5E8',
          border: '#166534',
          text: '#155C2F',
          textDeep: '#0E3B1F'
        },
        warning: {
          bg: '#FEF0C7',
          border: '#D97706',
          text: '#92400E',
          textDeep: '#78350F'
        },
        danger: {
          bg: '#FDE2E4',
          border: '#C81E2B',
          text: '#991B24',
          textDeep: '#7A121A'
        }
      },
      selection: {
        bg: '#FDE68A'
      },
      home: {
        heroNameColor: 'transparent',
        heroNameBackground:
          '-webkit-linear-gradient(120deg, #C81E2B 25%, #D97706 62%, #166534)',
        heroImageBackground:
          'linear-gradient(-45deg, #C81E2B 36%, #FBBF24 68%, #22C55E 100%)',
        heroImageFilter: 'blur(46px)'
      }
    },
    dark: {
      brand: {
        1: '#FF4D5A',
        2: '#34D379',
        3: '#FBBF24',
        soft: '#331419'
      },
      bg: '#111815',
      bgAlt: '#0C120F',
      bgElv: '#18221D',
      text: {
        1: '#F8F5EE',
        2: '#D2DDD6',
        3: '#95A79D'
      },
      button: {
        brand: {
          bg: '#C81E2B',
          border: '#E11D48',
          text: '#FFFDF9',
          hoverBorder: '#34D379',
          hoverText: '#09140E',
          hoverBg: '#34D379',
          activeBorder: '#10B981',
          activeText: '#09140E',
          activeBg: '#10B981'
        },
        alt: {
          bg: '#166534',
          text: '#FFFDF9',
          hoverBg: '#1E7E43',
          hoverText: '#FFFDF9'
        }
      },
      customBlock: {
        info: {
          bg: '#102A24',
          border: '#2DD4BF',
          text: '#CCFBF1',
          textDeep: '#99F6E4'
        },
        tip: {
          bg: '#0E2A1B',
          border: '#34D379',
          text: '#D1FAE5',
          textDeep: '#A7F3D0'
        },
        warning: {
          bg: '#2E2208',
          border: '#FBBF24',
          text: '#FEF3C7',
          textDeep: '#FDE68A'
        },
        danger: {
          bg: '#331016',
          border: '#FF4D5A',
          text: '#FFE4E6',
          textDeep: '#FECDD3'
        }
      },
      selection: {
        bg: '#7A1C24'
      },
      home: {
        heroNameColor: 'transparent',
        heroNameBackground:
          '-webkit-linear-gradient(120deg, #FF4D5A 25%, #FBBF24 62%, #34D379)',
        heroImageBackground:
          'linear-gradient(-45deg, #E11D48 35%, #FBBF24 68%, #16A34A 100%)',
        heroImageFilter: 'blur(46px)'
      }
    }
  }
}
