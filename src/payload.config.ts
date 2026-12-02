import path from 'path'
import { buildConfig } from 'payload'
import { mcpPlugin } from '@payloadcms/plugin-mcp'
import { en as adminLanguage } from '@payloadcms/translations/languages/en'
import { fileURLToPath } from 'url'
import { Admins } from './collections/Admins'
import { Media } from './collections/Media'
import { Folders } from './collections/Folders'
import { Tags } from './collections/Tags'
import { LaunchNotifications } from './collections/LaunchNotifications'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const dummyDbAdapter = () => ({
  name: 'stub-db',
  defaultIDType: 'text' as const,
  init: async () => {},
  connect: async () => {},
  destroy: async () => {},
  beginTransaction: async () => null,
  commitTransaction: async () => {},
  rollbackTransaction: async () => {},
  create: async ({ data }: any) => ({ id: '1', ...data }),
  find: async () => ({ docs: [], totalDocs: 0, limit: 10, totalPages: 1, page: 1, pagingCounter: 1, hasPrevPage: false, hasNextPage: false, prevPage: null, nextPage: null }),
  findOne: async () => null,
  updateOne: async ({ data }: any) => data,
  deleteOne: async () => ({}),
  deleteMany: async () => {},
  count: async () => ({ totalDocs: 0 }),
  findGlobal: async () => ({}),
  createGlobal: async ({ data }: any) => data,
  updateGlobal: async ({ data }: any) => data,
  queryDrafts: async () => ({ docs: [], totalDocs: 0, limit: 10, totalPages: 1, page: 1, pagingCounter: 1, hasPrevPage: false, hasNextPage: false, prevPage: null, nextPage: null }),
  findVersions: async () => ({ docs: [], totalDocs: 0, limit: 10, totalPages: 1, page: 1, pagingCounter: 1, hasPrevPage: false, hasNextPage: false, prevPage: null, nextPage: null }),
  createVersion: async ({ versionData }: any) => versionData,
  updateVersion: async ({ versionData }: any) => versionData,
  deleteVersions: async () => {},
  upsert: async ({ data }: any) => data,
})

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET || 'mytripraja-secret-key-2026',
  db: dummyDbAdapter as any,
  admin: {
    user: Admins.slug,
    constrainWidth: true,
    dashboard: {
      widgets: [],
      defaultLayout: [
        { widgetSlug: 'activity', width: 'full' },
        { widgetSlug: 'collections', width: 'full' },
      ],
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  i18n: {
    fallbackLanguage: 'en',
    supportedLanguages: { en: adminLanguage },
  },
  collections: [Admins, Media, Folders, Tags, LaunchNotifications],
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  localization: {
    locales: [{ code: 'en', label: 'English' }],
    fallback: true,
    defaultLocale: 'en',
  },
  plugins: [mcpPlugin({})],
})