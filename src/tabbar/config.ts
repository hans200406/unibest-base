import type { TabBar } from '@uni-helper/vite-plugin-uni-pages'
import type { CustomTabBarItem, NativeTabBarItem } from './types'

export const TABBAR_STRATEGY_MAP = {
  NO_TABBAR: 0,
  NATIVE_TABBAR: 1,
  CUSTOM_TABBAR: 2,
}

export const selectedTabbarStrategy = TABBAR_STRATEGY_MAP.CUSTOM_TABBAR

export const nativeTabbarList: NativeTabBarItem[] = [
  { iconPath: 'static/tabbar/home.png', selectedIconPath: 'static/tabbar/homeHL.png', pagePath: 'pages/index/index', text: '首页' },
  { iconPath: 'static/tabbar/example.png', selectedIconPath: 'static/tabbar/exampleHL.png', pagePath: 'pages/tasks/tasks', text: '任务' },
  { iconPath: 'static/tabbar/scan.png', selectedIconPath: 'static/tabbar/scan.png', pagePath: 'pages/report/report', text: '上报' },
  { iconPath: 'static/tabbar/personal.png', selectedIconPath: 'static/tabbar/personalHL.png', pagePath: 'pages/me/me', text: '我的' },
]

export const customTabbarList: CustomTabBarItem[] = [
  { text: '首页', pagePath: 'pages/index/index', iconType: 'unocss', icon: 'i-carbon-home' },
  { text: '任务', pagePath: 'pages/tasks/tasks', iconType: 'unocss', icon: 'i-carbon-checkmark-outline' },
  { text: '上报', pagePath: 'pages/report/report', iconType: 'unocss', icon: 'i-carbon-add-alt' },
  { text: '我的', pagePath: 'pages/me/me', iconType: 'unocss', icon: 'i-carbon-user' },
]

export const tabbarCacheEnable = [TABBAR_STRATEGY_MAP.NATIVE_TABBAR, TABBAR_STRATEGY_MAP.CUSTOM_TABBAR].includes(selectedTabbarStrategy)
export const customTabbarEnable = selectedTabbarStrategy === TABBAR_STRATEGY_MAP.CUSTOM_TABBAR
export const needHideNativeTabbar = selectedTabbarStrategy === TABBAR_STRATEGY_MAP.CUSTOM_TABBAR

const tabbarListWithoutIcons = customTabbarEnable
  ? customTabbarList.map(item => ({ text: item.text, pagePath: item.pagePath }))
  : nativeTabbarList

export const tabbarList = customTabbarEnable ? customTabbarList : nativeTabbarList

const configuredTabbar: TabBar = {
  custom: customTabbarEnable,
  color: '#64748b',
  selectedColor: '#059669',
  backgroundColor: '#ffffff',
  borderStyle: 'black',
  height: '54px',
  fontSize: '10px',
  iconWidth: '24px',
  spacing: '3px',
  list: tabbarListWithoutIcons as unknown as TabBar['list'],
}

export const tabBar = tabbarCacheEnable ? configuredTabbar : {}
