// Blog schemas export
import author from './author'
import post from './post'
import theme from './theme'
import settings from './settings'
import header from './header'
import youtube from './youtube'
import parameters from './parameters'

export const blogSchemas = [
  // Singletons
  settings,
  header,
  // Documents
  post,
  author,
  theme,
  // Objects
  youtube,
  parameters,
]
