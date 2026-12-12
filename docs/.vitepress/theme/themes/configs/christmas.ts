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
        1: '#B81D33',
        2: '#116149',
        3: '#116149',
        soft: '#FCE8EC'
      },
      bg: '#F7F9FB',
      bgAlt: '#EDF1F5',
      bgElv: '#FFFFFF',
      text: {
        1: '#161D24',
        2: '#44515E',
        3: '#687684'
      },
      button: {
        brand: {
          bg: '#116149',
          border: '#0B4A37',
          text: '#FFFFFF',
          hoverBorder: '#083B2C',
          hoverText: '#FFFFFF',
          hoverBg: '#0D503C',
          activeBorder: '#062E22',
          activeText: '#FFFFFF',
          activeBg: '#0A4030'
        },
        alt: {
          bg: '#E6ECF2',
          text: '#1A232B',
          hoverBg: '#D9E2EC',
          hoverText: '#0E141A'
        }
      },
      customBlock: {
        info: {
          bg: '#E6F2FA',
          border: '#256D9C',
          text: '#184C6E',
          textDeep: '#113752'
        },
        tip: {
          bg: '#E5F5EF',
          border: '#197057',
          text: '#104F3D',
          textDeep: '#0B3B2D'
        },
        warning: {
          bg: '#FDF3D7',
          border: '#B8831C',
          text: '#7D540C',
          textDeep: '#5E3D07'
        },
        danger: {
          bg: '#FCE8EC',
          border: '#B81D33',
          text: '#8A1324',
          textDeep: '#690D1A'
        }
      },
      selection: {
        bg: '#F7E3B5'
      },
      home: {
        heroNameColor: 'transparent',
        heroNameBackground: 'linear-gradient(120deg, #C41E3A 28%, #B57618 90%)',
        heroImageBackground:
          'radial-gradient(circle at 30% 25%, rgba(255, 255, 255, 0.75), transparent 55%), linear-gradient(-45deg, #F06A7E 50%, #44C79B 50%)',
        heroImageFilter: 'blur(56px)'
      }
    },
    dark: {
      brand: {
        1: '#38C695',
        2: '#F56576',
        3: '#C9243F',
        soft: '#132B26'
      },
      bg: '#12151B',
      bgAlt: '#0D1015',
      bgElv: '#1A1F28',
      text: {
        1: '#F0F3F7',
        2: '#B8C1CE',
        3: '#828E9E'
      },
      button: {
        brand: {
          bg: '#136F54',
          border: '#1E8E6D',
          text: '#FFFFFF',
          hoverBorder: '#29AD86',
          hoverText: '#FFFFFF',
          hoverBg: '#198767',
          activeBorder: '#136F54',
          activeText: '#FFFFFF',
          activeBg: '#0E5943'
        },
        alt: {
          bg: '#1E242E',
          text: '#E5EAF0',
          hoverBg: '#28303D',
          hoverText: '#FFFFFF'
        }
      },
      customBlock: {
        info: {
          bg: '#102130',
          border: '#3282B8',
          text: '#C8E6FA',
          textDeep: '#8FD0F7'
        },
        tip: {
          bg: '#0D2620',
          border: '#208266',
          text: '#C2F2E2',
          textDeep: '#84E3C5'
        },
        warning: {
          bg: '#2A210D',
          border: '#C7962E',
          text: '#FCE8B8',
          textDeep: '#F5D07A'
        },
        danger: {
          bg: '#2E1119',
          border: '#C9243F',
          text: '#FAD0D8',
          textDeep: '#F599AA'
        }
      },
      selection: {
        bg: '#6B1D2F'
      },
      home: {
        heroNameColor: 'transparent',
        heroNameBackground: 'linear-gradient(120deg, #F04E62 28%, #F7EBD5 84%)',
        heroImageBackground:
          'radial-gradient(circle at 30% 25%, rgba(248, 250, 252, 0.45), transparent 55%), linear-gradient(-45deg, #D92B45 50%, #1CA378 50%)',
        heroImageFilter: 'blur(56px)'
      }
    }
  }
}
