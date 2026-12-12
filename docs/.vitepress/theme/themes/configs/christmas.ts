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
        1: '#14663E',
        2: '#C21E32',
        3: '#C21E32',
        soft: '#E2F3EA'
      },
      bg: '#F3F7F4',
      bgAlt: '#E6EFE9',
      bgElv: '#FBFDFC',
      text: {
        1: '#14211A',
        2: '#3E5247',
        3: '#5C7366'
      },
      button: {
        brand: {
          bg: '#C21E32',
          border: '#9E1627',
          text: '#FFFFFF',
          hoverBorder: '#82111F',
          hoverText: '#FFFFFF',
          hoverBg: '#A61729',
          activeBorder: '#6B0D19',
          activeText: '#FFFFFF',
          activeBg: '#8A1221'
        },
        alt: {
          bg: '#DFEAE3',
          text: '#16261E',
          hoverBg: '#D0E0D6',
          hoverText: '#0E1A14'
        }
      },
      customBlock: {
        info: {
          bg: '#E6F2F8',
          border: '#256D9C',
          text: '#184C6E',
          textDeep: '#113752'
        },
        tip: {
          bg: '#E0F3E8',
          border: '#1C7046',
          text: '#124D30',
          textDeep: '#0B3621'
        },
        warning: {
          bg: '#FDF2D4',
          border: '#B8831C',
          text: '#7D540C',
          textDeep: '#5E3D07'
        },
        danger: {
          bg: '#FCE8EA',
          border: '#C21E32',
          text: '#8A1324',
          textDeep: '#690D1A'
        }
      },
      selection: {
        bg: '#F7E3A8'
      },
      home: {
        heroNameColor: 'transparent',
        heroNameBackground: 'linear-gradient(120deg, #C41E33 26%, #C98A14 90%)',
        heroImageBackground:
          'radial-gradient(circle at 30% 25%, rgba(255, 255, 255, 0.7), transparent 55%), linear-gradient(135deg, #F05A66 48%, #F5C44E 52%)',
        heroImageFilter: 'blur(54px)'
      }
    },
    dark: {
      brand: {
        1: '#F26D76',
        2: '#F5CC6A',
        3: '#197A4B',
        soft: '#33191E'
      },
      bg: '#0E1A15',
      bgAlt: '#09120E',
      bgElv: '#15251E',
      text: {
        1: '#F2F7F4',
        2: '#B8CCC1',
        3: '#829E8F'
      },
      button: {
        brand: {
          bg: '#156B41',
          border: '#1E8C56',
          text: '#FFFFFF',
          hoverBorder: '#28AD6B',
          hoverText: '#FFFFFF',
          hoverBg: '#1B8250',
          activeBorder: '#156B41',
          activeText: '#FFFFFF',
          activeBg: '#105433'
        },
        alt: {
          bg: '#1A2D24',
          text: '#E6F2EC',
          hoverBg: '#233B30',
          hoverText: '#FFFFFF'
        }
      },
      customBlock: {
        info: {
          bg: '#0E2430',
          border: '#3282B8',
          text: '#C8E6FA',
          textDeep: '#8FD0F7'
        },
        tip: {
          bg: '#0D291E',
          border: '#248F5C',
          text: '#C4F5DE',
          textDeep: '#82E6B8'
        },
        warning: {
          bg: '#2D220A',
          border: '#CC9829',
          text: '#FCE9BA',
          textDeep: '#F5D07A'
        },
        danger: {
          bg: '#331218',
          border: '#CC2B3E',
          text: '#FAD0D6',
          textDeep: '#F599A6'
        }
      },
      selection: {
        bg: '#1C5E3E'
      },
      home: {
        heroNameColor: 'transparent',
        heroNameBackground: 'linear-gradient(120deg, #F04E5E 26%, #F5D07A 86%)',
        heroImageBackground:
          'radial-gradient(circle at 30% 25%, rgba(255, 250, 240, 0.42), transparent 55%), linear-gradient(135deg, #D92B3E 48%, #F0B43C 52%)',
        heroImageFilter: 'blur(54px)'
      }
    }
  }
}
