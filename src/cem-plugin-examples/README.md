# <img align="left" src="https://github.com/webcomponents-preview/client/raw/main/src/assets/icons/logo.svg" alt="WCP Logo" height="43px"> @webcomponents-preview/cem-plugin-examples

[![Workflow status](https://github.com/webcomponents-preview/cem-plugins/actions/workflows/checks.yml/badge.svg)](https://github.com/webcomponents-preview/cem-plugins/actions/workflows/checks.yml)
[![npm Release](https://badgen.net/npm/v/@webcomponents-preview/cem-plugin-examples/latest?label=@webcomponents-preview/cem-plugin-examples&color=cyan&icon=npm)](https://www.npmjs.com/package/@webcomponents-preview/cem-plugin-examples)

Adds inline examples tagged by `@example` to the manifest of the analyzed custom element class.

The added `examples` property is typed by augmenting `ClassDeclaration` of `custom-elements-manifest/schema`, so it is available on the declarations as soon as the package's types are loaded.
