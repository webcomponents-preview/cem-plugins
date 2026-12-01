# <img align="left" src="https://github.com/webcomponents-preview/client/raw/main/src/assets/icons/logo.svg" alt="WCP Logo" height="43px"> @webcomponents-preview/cem-plugin-grouping

[![Workflow status](https://github.com/webcomponents-preview/cem-plugins/actions/workflows/checks.yml/badge.svg)](https://github.com/webcomponents-preview/cem-plugins/actions/workflows/checks.yml)
[![npm Release](https://badgen.net/npm/v/@webcomponents-preview/cem-plugin-grouping/latest?label=@webcomponents-preview/cem-plugin-grouping&color=cyan&icon=npm)](https://www.npmjs.com/package/@webcomponents-preview/cem-plugin-grouping)

Allows grouping of custom elements in the preview client by providing a group name for a custom `groups` property.

The added `groups` property is typed by augmenting `ClassDeclaration` of `custom-elements-manifest/schema`, so it is available on the declarations as soon as the package's types are loaded.
