# <img align="left" src="https://github.com/webcomponents-preview/client/raw/main/src/assets/icons/logo.svg" alt="WCP Logo" height="43px"> @webcomponents-preview/cem-plugin-inline-readme

[![Workflow status](https://github.com/webcomponents-preview/cem-plugins/actions/workflows/checks.yml/badge.svg)](https://github.com/webcomponents-preview/cem-plugins/actions/workflows/checks.yml)
[![npm Release](https://badgen.net/npm/v/@webcomponents-preview/cem-plugin-inline-readme/latest?label=@webcomponents-preview/cem-plugin-inline-readme&color=cyan&icon=npm)](https://www.npmjs.com/package/@webcomponents-preview/cem-plugin-inline-readme)

Adds the provided readme contents to the analyzed custom element class declaration in a `readme` property.

The added `readme` property is typed by augmenting `ClassDeclaration` of `custom-elements-manifest/schema`, so it is available on the declarations as soon as the package's types are loaded.
