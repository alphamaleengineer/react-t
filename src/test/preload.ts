import { plugin } from 'bun';
import { GlobalRegistrator } from '@happy-dom/global-registrator';

GlobalRegistrator.register();

await import('./setup');

plugin({
  name: 'style-modules-mock',
  setup(build) {
    build.onLoad({ filter: /\.(scss|sass|css)$/ }, () => ({
      contents: 'export default new Proxy({}, { get: (_target, key) => String(key) });',
      loader: 'js',
    }));
  },
});
