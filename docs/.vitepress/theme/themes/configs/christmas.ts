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
        1: '#BE1E2D',
        2: '#156336',
        3: '#166534',
        soft: '#FCE8EA'
      },
      bg: '#F8F9FA',
      bgAlt: '#EEF1F4',
      bgElv: '#FFFFFF',
      text: {
        1: '#181E22',
        2: '#47535B',
        3: '#67757F'
      },
      button: {
        brand: {
          bg: '#166534',
          border: '#11522A',
          text: '#FFFFFF',
          hoverBorder: '#0D4021',
          hoverText: '#FFFFFF',
          hoverBg: '#12542B',
          activeBorder: '#0A331A',
          activeText: '#FFFFFF',
          activeBg: '#0E4322'
        },
        alt: {
          bg: '#E9EEF2',
          text: '#1E262B',
          hoverBg: '#DCE3E9',
          hoverText: '#0F1417'
        }
      },
      customBlock: {
        info: {
          bg: '#E8F3FA',
          border: '#246B99',
          text: '#194D6E',
          textDeep: '#123852'
        },
        tip: {
          bg: '#E6F5EC',
          border: '#1F7042',
          text: '#14522E',
          textDeep: '#0E3B21'
        },
        warning: {
          bg: '#FDF4DC',
          border: '#B8831C',
          text: '#7D550E',
          textDeep: '#5C3D08'
        },
        danger: {
          bg: '#FCE8EA',
          border: '#BE1E2D',
          text: '#8C1520',
          textDeep: '#690F17'
        }
      },
      selection: {
        bg: '#CBEED8'
      },
      home: {
        heroNameColor: 'transparent',
        heroNameBackground: 'linear-gradient(120deg, #D92638 20%, #8E1624 85%)',
        heroImageBackground:
          'linear-gradient(-45deg, #F26B74 50%, #48C77E 50%)',
        heroImageFilter: 'blur(52px)'
      }
    },
    dark: {
      brand: {
        1: '#3FC46E',
        2: '#F56A73',
        3: '#C92A37',
        soft: '#152E22'
      },
      bg: '#131618',
      bgAlt: '#0E1113',
      bgElv: '#1B2023',
      text: {
        1: '#F2F5F7',
        2: '#B8C2C8',
        3: '#839099'
      },
      button: {
        brand: {
          bg: '#196B3D',
          border: '#24854E',
          text: '#FFFFFF',
          hoverBorder: '#2FA360',
          hoverText: '#FFFFFF',
          hoverBg: '#20804A',
          activeBorder: '#196B3D',
          activeText: '#FFFFFF',
          activeBg: '#145530'
        },
        alt: {
          bg: '#23292D',
          text: '#E6ECF0',
          hoverBg: '#2F373C',
          hoverText: '#FFFFFF'
        }
      },
      customBlock: {
        info: {
          bg: '#10222E',
          border: '#2D7FB3',
          text: '#C7E7FA',
          textDeep: '#8CD0F5'
        },
        tip: {
          bg: '#0E261B',
          border: '#24824E',
          text: '#C4F2D6',
          textDeep: '#82E3A8'
        },
        warning: {
          bg: '#2B210C',
          border: '#C4922B',
          text: '#FAE7B8',
          textDeep: '#F5CF76'
        },
        danger: {
          bg: '#2E1116',
          border: '#C92A37',
          text: '#FAD0D5',
          textDeep: '#F59CA5'
        }
      },
      selection: {
        bg: '#6E1D28'
      },
      home: {
        heroNameColor: 'transparent',
        heroNameBackground: 'linear-gradient(120deg, #E03A46 28%, #F4F7F9 82%)',
        heroImageBackground:
          'linear-gradient(-45deg, #D92B3A 48%, #1F9D55 52%)',
        heroImageFilter: 'blur(52px)'
      }
    }
  }
}
