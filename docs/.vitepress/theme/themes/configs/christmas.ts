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
        1: '#C41E2B',
        2: '#9E1520',
        3: '#166534',
        soft: '#FCEAEA'
      },
      bg: '#FAF9F8',
      bgAlt: '#F2F1F0',
      bgElv: 'rgba(250, 249, 248, 0.9)',
      text: {
        1: '#1E1B1B',
        2: '#4E4747',
        3: '#736B6B'
      },
      button: {
        brand: {
          bg: '#C41E2B',
          border: '#A31621',
          text: '#FFFFFF',
          hoverBorder: '#8A121C',
          hoverText: '#FFFFFF',
          hoverBg: '#A81824',
          activeBorder: '#730F17',
          activeText: '#FFFFFF',
          activeBg: '#8A121C'
        },
        alt: {
          bg: '#EAE8E6',
          text: '#242020',
          hoverBg: '#DFDCDA',
          hoverText: '#141212'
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
          bg: '#E6F5EC',
          border: '#1F6E43',
          text: '#14532D',
          textDeep: '#0E3B20'
        },
        warning: {
          bg: '#FBF3DC',
          border: '#B5811F',
          text: '#7D5610',
          textDeep: '#5E3E0A'
        },
        danger: {
          bg: '#FCE9EB',
          border: '#C41E2B',
          text: '#8C1620',
          textDeep: '#6B1018'
        }
      },
      selection: {
        bg: '#D1F2DE'
      },
      home: {
        heroNameColor: 'transparent',
        heroNameBackground: 'linear-gradient(120deg, #D62828 25%, #8A1424)',
        heroImageBackground:
          'linear-gradient(-45deg, #F05252 50%, #34C769 50%)',
        heroImageFilter: 'blur(52px)'
      }
    },
    dark: {
      brand: {
        1: '#F25C54',
        2: '#FF7E78',
        3: '#C92A2A',
        soft: '#361719'
      },
      bg: '#171415',
      bgAlt: '#121011',
      bgElv: '#1F1B1C',
      text: {
        1: '#F5F2F0',
        2: '#C8C2C0',
        3: '#948E8C'
      },
      button: {
        brand: {
          bg: '#C92A2A',
          border: '#E03E3E',
          text: '#FFFFFF',
          hoverBorder: '#F25C54',
          hoverText: '#FFFFFF',
          hoverBg: '#DF3636',
          activeBorder: '#B52222',
          activeText: '#FFFFFF',
          activeBg: '#A61E1E'
        },
        alt: {
          bg: '#2A2627',
          text: '#EDEAE8',
          hoverBg: '#363133',
          hoverText: '#FFFFFF'
        }
      },
      customBlock: {
        info: {
          bg: '#13222E',
          border: '#3B82B6',
          text: '#CBE6FA',
          textDeep: '#93CCF5'
        },
        tip: {
          bg: '#0E281B',
          border: '#217346',
          text: '#C6F2D8',
          textDeep: '#8AE4B0'
        },
        warning: {
          bg: '#2E220B',
          border: '#C48F23',
          text: '#FCE6B0',
          textDeep: '#F5CE73'
        },
        danger: {
          bg: '#331215',
          border: '#C9363E',
          text: '#FAD2D4',
          textDeep: '#F59FA4'
        }
      },
      selection: {
        bg: '#1C5435'
      },
      home: {
        heroNameColor: 'transparent',
        heroNameBackground: 'linear-gradient(120deg, #F25454 32%, #F8F6F2)',
        heroImageBackground:
          'linear-gradient(-45deg, #D92B36 50%, #1E9E54 50%)',
        heroImageFilter: 'blur(52px)'
      }
    }
  }
}
