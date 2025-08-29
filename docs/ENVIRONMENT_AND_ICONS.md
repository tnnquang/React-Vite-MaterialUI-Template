# Environment Configuration Guide

## Environment Files Structure

This project uses different environment files for different deployment modes với **priority system**:

### File Priority (Highest to Lowest)

1. `.env.[mode].local` - Mode-specific local override (ignored by git)
2. `.env.local` - General local override (ignored by git)
3. `.env.[mode]` - Mode-specific configuration (committed to git)
4. ~~`.env`~~ - **REMOVED** - Base file no longer used

### Available Modes

- **`dev`** - Development mode (`.env.dev`)
- **`uat`** - UAT/Testing mode (`.env.uat`)
- **`prod`** - Production mode (`.env.prod`)

## Usage### Development

```bash
# Run development server
yarn dev
# or
npm run dev

# Build for development
yarn build:dev
# or
npm run build:dev
```

### UAT/Testing

```bash
# Run UAT server
yarn dev:uat
# or
npm run dev:uat

# Build for UAT
yarn build:uat
# or
npm run build:uat
```

### Production

```bash
# Build for production
yarn build:prod
# or
npm run build:prod

# Preview production build
yarn preview:prod
# or
npm run preview:prod
```

## Environment Variables

All environment variables must be prefixed with `VITE_` to be accessible in the frontend.

### Available Variables

| Variable                | Description              | Default                         |
| ----------------------- | ------------------------ | ------------------------------- |
| `VITE_APP_NAME`         | Application name         | React Vite Material UI Template |
| `VITE_APP_VERSION`      | Application version      | 1.0.0                           |
| `VITE_API_BASE_URL`     | API base URL             | localhost:3000                  |
| `VITE_API_TIMEOUT`      | API timeout in ms        | 10000                           |
| `VITE_ENABLE_PWA`       | Enable PWA features      | true                            |
| `VITE_ENABLE_SENTRY`    | Enable error tracking    | false                           |
| `VITE_ENABLE_ANALYTICS` | Enable analytics         | false                           |
| `VITE_NODE_ENV`         | Node environment         | development                     |
| `VITE_MINIFY`           | Enable code minification | false                           |
| `VITE_SOURCEMAP`        | Generate source maps     | true                            |

## Icons Optimization

This project uses an optimized icon system to reduce bundle size:

### Usage

```tsx
// Import from optimized icons module
import { MdSearch, MdClose, Icons } from '@/components/icons'

// Direct import
<MdSearch size={20} />
<MdClose size={16} />

// Using Icons object
<Icons.Search size={20} />
<Icons.Close size={16} />
```

### Available Icons

- Search: `MdSearch` or `Icons.Search`
- Close: `MdClose` or `Icons.Close`
- Inbox: `MdInbox` or `Icons.Inbox`
- Home: `MdHome` or `Icons.Home`
- Settings: `MdSettings` or `Icons.Settings`
- Person: `MdPerson` or `Icons.Person`
- Menu: `MdMenu` or `Icons.Menu`
- Add: `MdAdd` or `Icons.Add`
- Edit: `MdEdit` or `Icons.Edit`
- Delete: `MdDelete` or `Icons.Delete`
- And many more...

### Benefits

1. **Tree Shaking**: Only imported icons are bundled
2. **Centralized Management**: All icons in one place
3. **Consistent Sizing**: Standardized icon sizes
4. **Better Performance**: Icons are pre-optimized and cached
5. **Type Safety**: Full TypeScript support

## Build Optimizations

### Bundle Splitting

The build process automatically splits code into optimized chunks:

- `vendor`: React core libraries
- `router`: React Router DOM
- `ui`: Material-UI components
- `utils`: Utility libraries (lodash, axios, dayjs)
- `redux`: State management libraries
- `query`: React Query
- `icons`: React Icons (Material Design)

### Performance Features

1. **Preloading**: Critical resources are preloaded
2. **Code Splitting**: Automatic chunk splitting for better caching
3. **Tree Shaking**: Unused code is eliminated
4. **Asset Optimization**: Images, fonts, and other assets are optimized
5. **Compression**: Gzip compression for production builds

## Best Practices

1. **Environment Variables**: Always prefix with `VITE_`
2. **Icons**: Use centralized icon module instead of direct imports
3. **Assets**: Place static assets in `/public` folder
4. **Images**: Use WebP format when possible
5. **Fonts**: Preload critical fonts in `index.html`

## Troubleshooting

### Environment Variables Not Working

- Ensure variables are prefixed with `VITE_`
- Restart development server after adding new variables
- Check that the correct `.env.[mode]` file exists

### Build Issues

- Clear Vite cache: `rm -rf node_modules/.vite`
- Clear dist folder: `rm -rf dist`
- Reinstall dependencies: `rm -rf node_modules && yarn install`

### Icon Issues

- Import from `@/components/icons` instead of `react-icons/md`
- Check that the icon name exists in the icons module
- Restart development server after adding new icons
