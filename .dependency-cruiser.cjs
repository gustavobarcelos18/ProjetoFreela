// Camadas descritas em brain/arquitetura.md.
const forbid = (name, from, to) => ({
  name,
  severity: 'error',
  from: { path: from },
  to: { path: to },
});

module.exports = {
  forbidden: [
    { name: 'no-circular', severity: 'error', from: {}, to: { circular: true } },
    { name: 'resolvable', severity: 'error', from: {}, to: { couldNotResolve: true } },
    forbid(
      'core-is-independent',
      '^shared/core',
      '^(frontend|backend|shared/(ui|api))|node_modules/(react|react-dom|next|motion|gsap|@supabase)/',
    ),
    forbid(
      'ui-only-uses-core',
      '^shared/ui',
      '^(frontend|backend|shared/api)|node_modules/(next|@supabase)/',
    ),
    forbid('api-only-uses-core', '^shared/api', '^(frontend|backend|shared/ui)'),
    forbid('web-is-isolated', '^frontend/web', '^frontend/mobile'),
    forbid('mobile-is-isolated', '^frontend/mobile', '^frontend/web|node_modules/next/'),
    forbid('screens-use-shared-api', '^frontend', 'node_modules/@supabase/'),
    forbid('gsap-only-on-web', '^(shared|frontend/mobile)', 'node_modules/gsap/'),
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    exclude: { path: '(^|/)([.]next|dist)/' },
    tsPreCompilationDeps: true,
    enhancedResolveOptions: {
      exportsFields: ['exports'],
      conditionNames: ['import', 'require', 'types', 'default'],
    },
  },
};
