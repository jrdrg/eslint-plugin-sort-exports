declare const plugin: {
  rules: {
    // Ideally, this would be typed as `Rule.RuleModule` instead of `any`. But since this plugin
    // uses a deprecated version of ESLint, using the real type will surface an error to end-users:
    // Module '"eslint"' has no exported member 'Rule'.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    "sort-exports": any;
  };
};

export default plugin;
