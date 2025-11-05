import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docs: [
    {
      type: 'doc',
      id: 'intro',
      label: 'Overview',
    },
    {
      type: 'category',
      label: 'Host vs MFE',
      items: [
        'overview/host-vs-mfe',
        'governance/responsibility-matrix',
        'governance/sdk-contract',
        'governance/package-sharing-bundling',
        'governance/orchestration-deeplinks',
        'governance/routing-navigation',
      ],
    },
    {
      type: 'category',
      label: 'Architecture & State',
      items: [
        'governance/state-management',
        'governance/project-structure',
        'governance/styling-theming-ui',
        'governance/code-quality-types',
        'governance/dev-environment-tooling',
      ],
    },
    {
      type: 'category',
      label: 'Testing, Perf & Security',
      items: [
        'governance/testing-strategy',
        'governance/performance-security',
        'governance/accessibility-i18n',
      ],
    },
    {
      type: 'category',
      label: 'Conventions & Scorecard',
      items: [
        'governance/naming-conventions',
        'governance/scorecard',
        'governance/auto-check-prompts',
        'governance/remediation-guide',
      ],
    },
    {
      type: 'category',
      label: 'Examples',
      items: [
        'examples/sdk-usage/positive',
        'examples/sdk-usage/negative',
        'examples/router/positive',
        'examples/router/negative',
        'examples/styling/positive',
        'examples/styling/negative',
        'examples/structure/positive',
        'examples/structure/negative',
        'examples/http-auth/positive',
        'examples/http-auth/negative',
        'examples/dev-env/positive',
        'examples/dev-env/negative',
        'examples/testing/positive',
        'examples/testing/negative',
        'examples/state/positive',
        'examples/state/negative',
      ],
    },
  ],
};

export default sidebars;
