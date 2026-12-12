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
        1: '#B81D30',
        2: '#855704',
        3: '#9A6808',
        soft: '#F9E6E8'
      },
      bg: '#F4F7F5',
      bgAlt: '#E9F0EC',
      bgElv: '#FCFDFC',
      text: {
        1: '#16201B',
        2: '#42524A',
        3: '#607369'
      },
      button: {
        brand: {
          bg: '#E0AC3E',
          border: '#C49125',
          text: '#16201B',
          hoverBorder: '#AD7D1A',
          hoverText: '#101814',
          hoverBg: '#D19B2C',
          activeBorder: '#946912',
          activeText: '#101814',
          activeBg: '#BF8B20'
        },
        alt: {
          bg: '#E2EAE5',
          text: '#1A2620',
          hoverBg: '#D4E0D9',
          hoverText: '#0F1713'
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
          bg: '#E3F3EA',
          border: '#1F6E47',
          text: '#134E31',
          textDeep: '#0D3823'
        },
        warning: {
          bg: '#FDF2D4',
          border: '#B8831C',
          text: '#7D540C',
          textDeep: '#5E3D07'
        },
        danger: {
          bg: '#FCE8EA',
          border: '#B81D30',
          text: '#8A1324',
          textDeep: '#690D1A'
        }
      },
      selection: {
        bg: '#F7E2A8'
      },
      home: {
        heroNameColor: 'transparent',
        heroNameBackground: 'linear-gradient(120deg, #C21E33 26%, #B87B14 90%)',
        heroImageBackground:
          'radial-gradient(circle at 30% 25%, rgba(255, 255, 255, 0.7), transparent 55%), linear-gradient(-45deg, #F06470 48%, #F2C14E 52%)',
        heroImageFilter: 'blur(54px)'
      }
    },
    dark: {
      brand: {
        1: '#EDC05C',
        2: '#F56E78',
        3: '#C22536',
        soft: '#2B2412'
      },
      bg: '#101714',
      bgAlt: '#0B110E',
      bgElv: '#17211C',
      text: {
        1: '#F1F5F2',
        2: '#B9C7BF',
        3: '#82968B'
      },
      button: {
        brand: {
          bg: '#E5B248',
          border: '#F2C96B',
          text: '#101714',
          hoverBorder: '#F7D98B',
          hoverText: '#0A100D',
          hoverBg: '#F0C05A',
          activeBorder: '#D49E32',
          activeText: '#101714',
          activeBg: '#D49E32'
        },
        alt: {
          bg: '#1D2823',
          text: '#E5EFEA',
          hoverBg: '#27362F',
          hoverText: '#FFFFFF'
        }
      },
      customBlock: {
        info: {
          bg: '#10242E',
          border: '#3282B8',
          text: '#C8E6FA',
          textDeep: '#8FD0F7'
        },
        tip: {
          bg: '#0D281D',
          border: '#248256',
          text: '#C2F2DC',
          textDeep: '#82E3B8'
        },
        warning: {
          bg: '#2E230B',
          border: '#C99628',
          text: '#FCE8B8',
          textDeep: '#F5D07A'
        },
        danger: {
          bg: '#311218',
          border: '#C22536',
          text: '#FAD0D6',
          textDeep: '#F599A6'
        }
      },
      selection: {
        bg: '#6E1B2B'
      },
      home: {
        heroNameColor: 'transparent',
        heroNameBackground: 'linear-gradient(120deg, #F04E5E 26%, #F5D07A 86%)',
        heroImageBackground:
          'radial-gradient(circle at 30% 25%, rgba(255, 250, 240, 0.42), transparent 55%), linear-gradient(-45deg, #D92B3E 48%, #F0B43C 52%)',
        heroImageFilter: 'blur(54px)'
      }
    }
  }
}
