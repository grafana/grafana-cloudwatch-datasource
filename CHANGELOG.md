# Changelog

## [12.11.6](https://github.com/grafana/grafana-cloudwatch-datasource/compare/v12.11.5...v12.11.6) (2026-12-08)


### 🐛 Bug Fixes

* **deps:** bump cross-spawn to 7.1.2 for CVE-2026-137199 ([#727](https://github.com/grafana/grafana-cloudwatch-datasource/issues/727)) ([075998e](https://github.com/grafana/grafana-cloudwatch-datasource/commit/075998e0c8fd9e723b92d95d6db89ad069b72553))
* **e2e:** bump plugin-e2e so Grafana 12.4 can select a visualization ([#732](https://github.com/grafana/grafana-cloudwatch-datasource/issues/732)) ([9260c08](https://github.com/grafana/grafana-cloudwatch-datasource/commit/9260c083c98a73b65561251990d820157a2eddae))

## [12.11.5](https://github.com/grafana/grafana-cloudwatch-datasource/compare/v12.11.4...v12.11.5) (2026-11-23)


### 🐛 Bug Fixes

* route PromQL alert queries to the correct executor ([#724](https://github.com/grafana/grafana-cloudwatch-datasource/issues/724)) ([323fc4a](https://github.com/grafana/grafana-cloudwatch-datasource/commit/323fc4ae1316c02ad63ed7519fdfa8bf40737efe))

## [12.11.4](https://github.com/grafana/grafana-cloudwatch-datasource/compare/v12.11.3...v12.11.4) (2026-11-21)


### 🐛 Bug Fixes

* **deps:** bump @grafana/aws-sdk to 0.13.1 ([#721](https://github.com/grafana/grafana-cloudwatch-datasource/issues/721)) ([2a5f647](https://github.com/grafana/grafana-cloudwatch-datasource/commit/2a5f647b8edfd9b5c17b89a86942258a30647975))
* route resource calls through DataSourceWithBackend.getResource ([#723](https://github.com/grafana/grafana-cloudwatch-datasource/issues/723)) ([c298324](https://github.com/grafana/grafana-cloudwatch-datasource/commit/c29832433bc516e216134b3ec275771411106157))


### 📝 Documentation

* say Assume Role ARN is required for Grafana Assume Role ([bd09778](https://github.com/grafana/grafana-cloudwatch-datasource/commit/bd097787fe1a06da755a92079488b3930ad44fc7)), closes [#557](https://github.com/grafana/grafana-cloudwatch-datasource/issues/557)


### ✅ Tests

* **e2e:** run a metric math query through the backend ([#656](https://github.com/grafana/grafana-cloudwatch-datasource/issues/656)) ([3217b31](https://github.com/grafana/grafana-cloudwatch-datasource/commit/3217b31a6fabe55c562203220b638a37acffb33c))

## [12.11.3](https://github.com/grafana/grafana-cloudwatch-datasource/compare/v12.11.2...v12.11.3) (2026-11-16)


### 🐛 Bug Fixes

* bound the OAM monitoring-account lookup before Logs queries ([#714](https://github.com/grafana/grafana-cloudwatch-datasource/issues/714)) ([4ca5268](https://github.com/grafana/grafana-cloudwatch-datasource/commit/4ca5268be1026758e8419435c2f7a86d4fdf124f))
* **deps:** update backend dependencies ([#671](https://github.com/grafana/grafana-cloudwatch-datasource/issues/671)) ([e49e9d6](https://github.com/grafana/grafana-cloudwatch-datasource/commit/e49e9d668fd7e56a33cda75c927f0cd557088a7b))
* gRPC deadlock that freezes the plugin connection under load ([#673](https://github.com/grafana/grafana-cloudwatch-datasource/issues/673)) ([c7fb5a1](https://github.com/grafana/grafana-cloudwatch-datasource/commit/c7fb5a13a07cc11263e5f028e98c1c0984999016))
* **security/medium/:** update dependency glob to v14 [security] ([#675](https://github.com/grafana/grafana-cloudwatch-datasource/issues/675)) ([d2c71b0](https://github.com/grafana/grafana-cloudwatch-datasource/commit/d2c71b09999b343de7f66454e0f8909bee3daf97))


### 📝 Documentation

* fix query inspector link and label for new query editor ([fd79542](https://github.com/grafana/grafana-cloudwatch-datasource/commit/fd79542dc04f02e5414cd7f503063b621e7f4d85))
* fix query inspector link and label for the new query editor ([#672](https://github.com/grafana/grafana-cloudwatch-datasource/issues/672)) ([fd79542](https://github.com/grafana/grafana-cloudwatch-datasource/commit/fd79542dc04f02e5414cd7f503063b621e7f4d85))


### 🤖 Continuous Integration

* pause the bundled image workflow ([#669](https://github.com/grafana/grafana-cloudwatch-datasource/issues/669)) ([25b92a6](https://github.com/grafana/grafana-cloudwatch-datasource/commit/25b92a61af36dff99c2874f1344da5f53392f90a))
* pause the bundled image workflow ([#669](https://github.com/grafana/grafana-cloudwatch-datasource/issues/669)) ([36c5feb](https://github.com/grafana/grafana-cloudwatch-datasource/commit/36c5feb2d0460cb877f3c8304f68baebd5e03fe4))

## [12.11.2](https://github.com/grafana/grafana-cloudwatch-datasource/compare/v12.11.1...v12.11.2) (2026-10-21)


### 🐛 Bug Fixes

* **deps:** update backend dependencies ([#659](https://github.com/grafana/grafana-cloudwatch-datasource/issues/659)) ([8797e75](https://github.com/grafana/grafana-cloudwatch-datasource/commit/8797e752141c961527db5cd163be318f3039a0d7))


### 🤖 Continuous Integration

* let a bundled-image dispatch opt out of the per-merge frontend ([#661](https://github.com/grafana/grafana-cloudwatch-datasource/issues/661)) ([0cfbd3a](https://github.com/grafana/grafana-cloudwatch-datasource/commit/0cfbd3a8ed7ce1a68b02c852d30e5f09ef34a9e6))

## [12.11.1](https://github.com/grafana/grafana-cloudwatch-datasource/compare/v12.11.0...v12.11.1) (2026-10-09)


### 🐛 Bug Fixes

* **cloudwatch:** return per-query error for unknown log action subtype instead of panicking ([#652](https://github.com/grafana/grafana-cloudwatch-datasource/issues/652)) ([f86743c](https://github.com/grafana/grafana-cloudwatch-datasource/commit/f86743c1b1c7b79a3c385473ca2fa19fa71d376b))


### 📝 Documentation

* **e2e:** document test quarantine convention ([#648](https://github.com/grafana/grafana-cloudwatch-datasource/issues/648)) ([7c38515](https://github.com/grafana/grafana-cloudwatch-datasource/commit/7c385155df59f1d75a8cb134fd535826a6bee694))

## [12.11.0](https://github.com/grafana/grafana-cloudwatch-datasource/compare/v12.10.3...v12.11.0) (2026-09-30)


### 🎉 Features

* add ap-southeast-6, us-northeast-1 and four ISO partition regions ([08fdc09](https://github.com/grafana/grafana-cloudwatch-datasource/commit/08fdc0936170fda321bd66953a43a057dcdda9b4))
* **logs:** load more log groups in the log group selector ([08fdc09](https://github.com/grafana/grafana-cloudwatch-datasource/commit/08fdc0936170fda321bd66953a43a057dcdda9b4))
* **logs:** return a next-page token from the log groups resource ([08fdc09](https://github.com/grafana/grafana-cloudwatch-datasource/commit/08fdc0936170fda321bd66953a43a057dcdda9b4))


### 🐛 Bug Fixes

* **a11y:** render external links with the accessible TextLink component ([08fdc09](https://github.com/grafana/grafana-cloudwatch-datasource/commit/08fdc0936170fda321bd66953a43a057dcdda9b4))
* **ci:** load Playwright config for Cloud E2E tests ([#643](https://github.com/grafana/grafana-cloudwatch-datasource/issues/643)) ([bc9eaff](https://github.com/grafana/grafana-cloudwatch-datasource/commit/bc9eaff63db5b8d854bbd79197e799c44edfec2b))

## [12.10.3](https://github.com/grafana/grafana-cloudwatch-datasource/compare/v12.10.2...v12.10.3) (2026-09-23)


### 🐛 Bug Fixes

* **cloudwatch:** disable go-cache janitor to stop per-instance goroutine leak ([#634](https://github.com/grafana/grafana-cloudwatch-datasource/issues/634)) ([c83d4d8](https://github.com/grafana/grafana-cloudwatch-datasource/commit/c83d4d8ac165dcae33f1b2d91a9249ade622fc40))
* **cloudwatch:** use non-nullable types in empty metric frames ([#625](https://github.com/grafana/grafana-cloudwatch-datasource/issues/625)) ([acd1a1f](https://github.com/grafana/grafana-cloudwatch-datasource/commit/acd1a1fe50c81332b7bccac4b08e81572fef580f))
* **deps:** bump @grafana/aws-sdk to 0.12.2 ([#639](https://github.com/grafana/grafana-cloudwatch-datasource/issues/639)) ([1bc185f](https://github.com/grafana/grafana-cloudwatch-datasource/commit/1bc185f62c084f01fdfaf72cd54d63c11390bb3f))
* **deps:** bump grafana-aws-sdk from 1.5.3 to 1.5.5 ([#640](https://github.com/grafana/grafana-cloudwatch-datasource/issues/640)) ([9712a68](https://github.com/grafana/grafana-cloudwatch-datasource/commit/9712a688ecff883cd043d6085be6b4374ba2c777))
* **sql:** drop dangling WHERE/AND for incomplete filters, plus test fixes ([#636](https://github.com/grafana/grafana-cloudwatch-datasource/issues/636)) ([a8674eb](https://github.com/grafana/grafana-cloudwatch-datasource/commit/a8674eb2ff750f4a5441312d8b9882e789f553dc))


### ✅ Tests

* **e2e:** bump @grafana/plugin-e2e to 3.12.0 and notify Slack when the nightly Cloud run fails ([#637](https://github.com/grafana/grafana-cloudwatch-datasource/issues/637)) ([9dce61c](https://github.com/grafana/grafana-cloudwatch-datasource/commit/9dce61c98fc6c6775e3c2c4c1bf0b820c3299270))
* **e2e:** quarantine the Query editor tests on the Cloud run ([#644](https://github.com/grafana/grafana-cloudwatch-datasource/issues/644)) ([713246f](https://github.com/grafana/grafana-cloudwatch-datasource/commit/713246ff1f4ffa61e8215fc622be9bac26f9e377))
* **e2e:** retry the Cloud datasource selection until it lands, and clean up after ([#642](https://github.com/grafana/grafana-cloudwatch-datasource/issues/642)) ([8c4b577](https://github.com/grafana/grafana-cloudwatch-datasource/commit/8c4b57768c9a3c52f5ccb0617e04cd2956292377))
* **e2e:** run one Playwright worker on CI ([#638](https://github.com/grafana/grafana-cloudwatch-datasource/issues/638)) ([14fd5e3](https://github.com/grafana/grafana-cloudwatch-datasource/commit/14fd5e32bd099fc15b4732ac1cd02b8d6b0dc985))

## [12.10.2](https://github.com/grafana/grafana-cloudwatch-datasource/compare/v12.10.1...v12.10.2) (2026-09-10)


### 🐛 Bug Fixes

* **deps:** patch npm CVEs without bumping [@grafana](https://github.com/grafana) packages ([#633](https://github.com/grafana/grafana-cloudwatch-datasource/issues/633)) ([dbd4e47](https://github.com/grafana/grafana-cloudwatch-datasource/commit/dbd4e47533ee1174ac05c5addbc741cd2e3cd2b2))
* **deps:** update backend dependencies ([#630](https://github.com/grafana/grafana-cloudwatch-datasource/issues/630)) ([a79c881](https://github.com/grafana/grafana-cloudwatch-datasource/commit/a79c881928472a6d3461f72ea5f49cac9a18d53e))
* **e2e:** create the Cloud datasource before the panel edit page loads ([#620](https://github.com/grafana/grafana-cloudwatch-datasource/issues/620)) ([a5c21b8](https://github.com/grafana/grafana-cloudwatch-datasource/commit/a5c21b877b4db6d8a8e6ad5c07e90946f777e783))
* **e2e:** create the query-editor datasource through the API on Cloud runs ([#618](https://github.com/grafana/grafana-cloudwatch-datasource/issues/618)) ([609394f](https://github.com/grafana/grafana-cloudwatch-datasource/commit/609394f80224001964b6f726db042fbb8ab15292))
* **metrics:** default statistic to empty string when omitted on math expression queries ([#611](https://github.com/grafana/grafana-cloudwatch-datasource/issues/611)) ([4774cdb](https://github.com/grafana/grafana-cloudwatch-datasource/commit/4774cdbcec96992f16807793fcf16f2ef8b654e1))


### 🤖 Continuous Integration

* add a dispatch-only caller for the bundled image pipeline ([#624](https://github.com/grafana/grafana-cloudwatch-datasource/issues/624)) ([c82b709](https://github.com/grafana/grafana-cloudwatch-datasource/commit/c82b7099e4df412bb4a9cd3213e88a595c486921))
* enrol in release-please and conventional commits ([#622](https://github.com/grafana/grafana-cloudwatch-datasource/issues/622)) ([132edbd](https://github.com/grafana/grafana-cloudwatch-datasource/commit/132edbddb6167df4dbb9d7d2eabaa662e7f7408a))
* onboard to the shared Cloud E2E workflow ([#614](https://github.com/grafana/grafana-cloudwatch-datasource/issues/614)) ([6dd9c5f](https://github.com/grafana/grafana-cloudwatch-datasource/commit/6dd9c5fc36c8d78c5b309dc81e26acde9a69ca6b))
* ship merges to dev0 and releases to the full rollout through the bundled pipeline ([#629](https://github.com/grafana/grafana-cloudwatch-datasource/issues/629)) ([8e569ec](https://github.com/grafana/grafana-cloudwatch-datasource/commit/8e569ec7f6fb1c2d5c4e2fea5e39e424517c7c10))

## 12.10.1

- fix(security): bump vulnerable deps (brace-expansion, immutable, fast-uri, ip-address) in [#612](https://github.com/grafana/grafana-cloudwatch-datasource/pull/612)
- tests: add e2e tests for cloudwatch logs query by data source name and type in [#605](https://github.com/grafana/grafana-cloudwatch-datasource/pull/605)
- Add documentation for cloudwatch promql support in [#606](https://github.com/grafana/grafana-cloudwatch-datasource/pull/606)
- Chore: Set engine-strict in [#608](https://github.com/grafana/grafana-cloudwatch-datasource/pull/608)
- Chore: Use npm as package manager in [#601](https://github.com/grafana/grafana-cloudwatch-datasource/pull/601)
- Update dependencies in [#607](https://github.com/grafana/grafana-cloudwatch-datasource/pull/607)

## 12.10.0

- Add promql visual query builder support in [#569](https://github.com/grafana/grafana-cloudwatch-datasource/pull/569)
- CloudWatch Logs: Add support for querying by data source name and type in [#586](https://github.com/grafana/grafana-cloudwatch-datasource/pull/586)
- Prefer per-datasource grafanaExternalId for Assume Role and /external-id in [#582](https://github.com/grafana/grafana-cloudwatch-datasource/pull/582)
- Bump @grafana/\* to 13.1.1 and update dependencies in [#602](https://github.com/grafana/grafana-cloudwatch-datasource/pull/602)

## 12.9.0

- Add PromQL raw query editor support in [#568](https://github.com/grafana/grafana-cloudwatch-datasource/pull/568)
- feat(logs): add new CloudWatch Logs Insights commands and functions in [#592](https://github.com/grafana/grafana-cloudwatch-datasource/pull/592)
- chore: make grafanaDependency prerelease-inclusive in [#567](https://github.com/grafana/grafana-cloudwatch-datasource/pull/567)
- Bump dependencies in [#598](https://github.com/grafana/grafana-cloudwatch-datasource/pull/598)
- Bump grafana/\* dependencies in [#594](https://github.com/grafana/grafana-cloudwatch-datasource/pull/594)
- fix(deps): update backend dependencies in [#593](https://github.com/grafana/grafana-cloudwatch-datasource/pull/593)
- fix(deps): update backend dependencies in [#585](https://github.com/grafana/grafana-cloudwatch-datasource/pull/585)
- chore(deps): update backend dependencies (major) in [#581](https://github.com/grafana/grafana-cloudwatch-datasource/pull/581)
- chore(deps): update dependency @grafana/scenes to v8 in [#553](https://github.com/grafana/grafana-cloudwatch-datasource/pull/553)

## 12.8.0

- feat(dsabstraction): add initial support for SQL abstractions in [#513](https://github.com/grafana/grafana-cloudwatch-datasource/pull/513)

## 12.7.1

- chore(deps): bump github.com/grafana/grafana-aws-sdk from 1.4.3 to 1.4.4 in [#531](https://github.com/grafana/grafana-cloudwatch-datasource/pull/531)

## 12.7.0

- chore(deps): update actions/create-github-app-token action to v3 in [#491](https://github.com/grafana/grafana-cloudwatch-datasource/pull/491)
- chore(deps): update dependency @grafana/plugin-e2e to v3.4.13 in [#523](https://github.com/grafana/grafana-cloudwatch-datasource/pull/523)
- chore(deps): update dependency prettier to v3.8.2 in [#522](https://github.com/grafana/grafana-cloudwatch-datasource/pull/522)
- fix(deps): update backend dependencies in [#521](https://github.com/grafana/grafana-cloudwatch-datasource/pull/521)
- chore(deps): update frontend dependencies in [#520](https://github.com/grafana/grafana-cloudwatch-datasource/pull/520)
- chore(deps): update module go.opentelemetry.io/otel/sdk to v1.43.0 [security] in [#519](https://github.com/grafana/grafana-cloudwatch-datasource/pull/519)
- Add session token handling for auth service support in [#518](https://github.com/grafana/grafana-cloudwatch-datasource/pull/518)
- chore(deps): update dependency @grafana/plugin-e2e to v3.4.12 in [#517](https://github.com/grafana/grafana-cloudwatch-datasource/pull/517)
- fix(deps): update backend dependencies in [#515](https://github.com/grafana/grafana-cloudwatch-datasource/pull/515)
- chore(deps): update frontend dependencies in [#514](https://github.com/grafana/grafana-cloudwatch-datasource/pull/514)
- chore(deps): update dependency @grafana/plugin-e2e to v3.4.11 in [#512](https://github.com/grafana/grafana-cloudwatch-datasource/pull/512)
- Update codeowners in [#511](https://github.com/grafana/grafana-cloudwatch-datasource/pull/511)
- Replace template README and add CONTRIBUTING.md in [#478](https://github.com/grafana/grafana-cloudwatch-datasource/pull/478)
- chore(deps): lock file maintenance in [#508](https://github.com/grafana/grafana-cloudwatch-datasource/pull/508)
- chore(deps): update grafana/shared-workflows/ action to in [#509](https://github.com/grafana/grafana-cloudwatch-datasource/pull/509)
- chore(deps): update frontend dependencies in [#506](https://github.com/grafana/grafana-cloudwatch-datasource/pull/506)
- fix(deps): update backend dependencies in [#507](https://github.com/grafana/grafana-cloudwatch-datasource/pull/507)
- chore(deps): update grafana/grafana-enterprise:latest docker digest to 8b65309 in [#505](https://github.com/grafana/grafana-cloudwatch-datasource/pull/505)
- Logs: remove datalink from results in [#484](https://github.com/grafana/grafana-cloudwatch-datasource/pull/484)
- chore(deps): update dependency @grafana/plugin-e2e to v3.4.10 in [#503](https://github.com/grafana/grafana-cloudwatch-datasource/pull/503)
- chore(deps): pin dependencies in [#504](https://github.com/grafana/grafana-cloudwatch-datasource/pull/504)
- chore(deps): update dependency @grafana/plugin-e2e to v3.4.9 in [#500](https://github.com/grafana/grafana-cloudwatch-datasource/pull/500)
- CloudWatch: add id to datalink in [#493](https://github.com/grafana/grafana-cloudwatch-datasource/pull/493)
- chore(deps): lock file maintenance in [#499](https://github.com/grafana/grafana-cloudwatch-datasource/pull/499)
- fix(deps): update backend dependencies in [#498](https://github.com/grafana/grafana-cloudwatch-datasource/pull/498)
- chore(deps): update frontend dependencies in [#497](https://github.com/grafana/grafana-cloudwatch-datasource/pull/497)
- chore(deps): update dependency webpack-cli to v7 in [#496](https://github.com/grafana/grafana-cloudwatch-datasource/pull/496)
- chore(deps): update module google.golang.org/grpc to v1.79.3 [security] in [#495](https://github.com/grafana/grafana-cloudwatch-datasource/pull/495)
- chore(deps): lock file maintenance in [#477](https://github.com/grafana/grafana-cloudwatch-datasource/pull/477)
- chore(deps): update dependency @grafana/plugin-e2e to v3.4.8 in [#494](https://github.com/grafana/grafana-cloudwatch-datasource/pull/494)
- chore(deps): update frontend dependencies in [#487](https://github.com/grafana/grafana-cloudwatch-datasource/pull/487)
- fix(deps): update module github.com/grafana/grafana-plugin-sdk-go to v0.290.1 in [#488](https://github.com/grafana/grafana-cloudwatch-datasource/pull/488)
- chore(deps): update grafana/grafana-enterprise:latest docker digest to 8e8fc4c in [#486](https://github.com/grafana/grafana-cloudwatch-datasource/pull/486)
- chore(deps): update actions/create-github-app-token digest to fee1f7d in [#485](https://github.com/grafana/grafana-cloudwatch-datasource/pull/485)
- chore(deps): update dependency @grafana/plugin-e2e to v3.4.7 in [#483](https://github.com/grafana/grafana-cloudwatch-datasource/pull/483)

## 12.6.0

- chore(deps): update frontend dependencies in [#475](https://github.com/grafana/grafana-cloudwatch-datasource/pull/475)
- fix(deps): update backend dependencies in [#474](https://github.com/grafana/grafana-cloudwatch-datasource/pull/474)
- chore(deps): lock file maintenance in [#451](https://github.com/grafana/grafana-cloudwatch-datasource/pull/451)
- Update renovate config to use data-sources base preset in [#467](https://github.com/grafana/grafana-cloudwatch-datasource/pull/467)
- fix(deps): update go patch updates in [#473](https://github.com/grafana/grafana-cloudwatch-datasource/pull/473)
- chore(deps): update typescript-eslint monorepo to v8.56.1 in [#472](https://github.com/grafana/grafana-cloudwatch-datasource/pull/472)
- chore(deps): update grafana/plugin-ci-workflows/ci-cd-workflows action to v6.1.1 in [#471](https://github.com/grafana/grafana-cloudwatch-datasource/pull/471)
- chore(deps): update dependency webpack to v5.105.3 in [#470](https://github.com/grafana/grafana-cloudwatch-datasource/pull/470)
- chore(deps): update dependency eslint-plugin-jsdoc to v62.7.1 in [#439](https://github.com/grafana/grafana-cloudwatch-datasource/pull/439)
- chore(deps): update actions/setup-node digest to 53b8394 in [#468](https://github.com/grafana/grafana-cloudwatch-datasource/pull/468)
- chore(deps): update dependency glob to v13.0.6 in [#449](https://github.com/grafana/grafana-cloudwatch-datasource/pull/449)
- Cloudwatch: Add log group prefix and all-log queries in [#437](https://github.com/grafana/grafana-cloudwatch-datasource/pull/437)

## 12.5.1

- chore(deps): update dependency @eslint/eslintrc to v3.3.4 in [#465](https://github.com/grafana/grafana-cloudwatch-datasource/pull/465)
- chore(deps): update eslint monorepo to v9.39.3 in [#452](https://github.com/grafana/grafana-cloudwatch-datasource/pull/452)
- update go to 1.25.7 in [#463](https://github.com/grafana/grafana-cloudwatch-datasource/pull/463)
- chore(deps): update dependency @grafana/scenes to v6.57.2 in [#461](https://github.com/grafana/grafana-cloudwatch-datasource/pull/461)
- fix(deps): update module github.com/aws/aws-sdk-go-v2/service/ec2 to v1.290.0 in [#457](https://github.com/grafana/grafana-cloudwatch-datasource/pull/457)
- chore(deps): update typescript-eslint monorepo to v8.56.0 in [#438](https://github.com/grafana/grafana-cloudwatch-datasource/pull/438)
- chore(deps): update dependency @grafana/scenes to v6.57.1 in [#458](https://github.com/grafana/grafana-cloudwatch-datasource/pull/458)
- chore(deps): update dependency @grafana/plugin-e2e to v3.3.3 in [#456](https://github.com/grafana/grafana-cloudwatch-datasource/pull/456)
- chore(deps): update dependency @grafana/scenes to v6.57.0 in [#454](https://github.com/grafana/grafana-cloudwatch-datasource/pull/454)
- chore(deps): update grafana/grafana-enterprise:latest docker digest to 582fc54 in [#455](https://github.com/grafana/grafana-cloudwatch-datasource/pull/455)
- chore(deps): update dependency css-loader to v7.1.4 in [#446](https://github.com/grafana/grafana-cloudwatch-datasource/pull/446)
- fix(deps): update module github.com/aws/aws-sdk-go-v2/service/ec2 to v1.289.1 in [#453](https://github.com/grafana/grafana-cloudwatch-datasource/pull/453)
- fix(deps): update module github.com/grafana/grafana-plugin-sdk-go to v0.289.0 in [#376](https://github.com/grafana/grafana-cloudwatch-datasource/pull/376)
- fix(deps): update aws-sdk-go-v2 monorepo in [#447](https://github.com/grafana/grafana-cloudwatch-datasource/pull/447)
- chore(deps): update dependency @grafana/scenes to v6.56.0 in [#450](https://github.com/grafana/grafana-cloudwatch-datasource/pull/450)
- chore(deps): update module go.opentelemetry.io/otel/sdk to v1.40.0 [security] in [#448](https://github.com/grafana/grafana-cloudwatch-datasource/pull/448)
- chore(deps): update dependency webpack to v5.105.2 in [#434](https://github.com/grafana/grafana-cloudwatch-datasource/pull/434)
- chore(deps): update dependency @grafana/scenes to v6.55.1 in [#445](https://github.com/grafana/grafana-cloudwatch-datasource/pull/445)
- chore(deps): update dependency glob to v13.0.3 in [#432](https://github.com/grafana/grafana-cloudwatch-datasource/pull/432)
- fix(deps): update module github.com/aws/aws-sdk-go-v2/service/ec2 to v1.287.0 in [#443](https://github.com/grafana/grafana-cloudwatch-datasource/pull/443)

## 12.5.0

- chore: support React 19 readiness in [#421](https://github.com/grafana/grafana-cloudwatch-datasource/pull/421)
- chore(deps): update dependency @grafana/scenes to v6.52.15 in [#424](https://github.com/grafana/grafana-cloudwatch-datasource/pull/424)
- chore(deps): update dependency @grafana/plugin-ui to v0.13.1 in [#423](https://github.com/grafana/grafana-cloudwatch-datasource/pull/423)
- chore(deps): update dependency @grafana/plugin-e2e to v3.2.2 in [#422](https://github.com/grafana/grafana-cloudwatch-datasource/pull/422)
- Add http proxy config setting in [#408](https://github.com/grafana/grafana-cloudwatch-datasource/pull/408)
- fix(deps): update module github.com/aws/aws-sdk-go-v2/service/ec2 to v1.285.0 in [#415](https://github.com/grafana/grafana-cloudwatch-datasource/pull/415)
- chore(deps): update dependency eslint-plugin-jsdoc to v62 in [#366](https://github.com/grafana/grafana-cloudwatch-datasource/pull/366)
- chore(deps): update dependency @grafana/scenes to v6.52.13 in [#412](https://github.com/grafana/grafana-cloudwatch-datasource/pull/412)
- fix(deps): update dependency @grafana/plugin-ui to ^0.13.0 in [#413](https://github.com/grafana/grafana-cloudwatch-datasource/pull/413)
- fix(deps): update module github.com/aws/aws-sdk-go-v2/service/ec2 to v1.284.0 in [#410](https://github.com/grafana/grafana-cloudwatch-datasource/pull/410)
- CloudWatch: Fix template variable intepolation for metrics queries in [#397](https://github.com/grafana/grafana-cloudwatch-datasource/pull/397)
- chore(deps): update typescript-eslint monorepo to v8.54.0 in [#396](https://github.com/grafana/grafana-cloudwatch-datasource/pull/396)
- chore(deps): update dependency css-loader to v7.1.3 in [#404](https://github.com/grafana/grafana-cloudwatch-datasource/pull/404)
- chore(deps): update dependency @swc/core to v1.15.11 in [#405](https://github.com/grafana/grafana-cloudwatch-datasource/pull/405)
- chore(deps): update actions/checkout digest to de0fac2 in [#409](https://github.com/grafana/grafana-cloudwatch-datasource/pull/409)
- CloudWatch Logs: Select log groups with the log group selector and $\_\_logGroups macro for OpenSearch Structured Query Language queries in [#401](https://github.com/grafana/grafana-cloudwatch-datasource/pull/401)
- fix(deps): update module github.com/aws/aws-sdk-go-v2/service/ec2 to v1.283.0 in [#407](https://github.com/grafana/grafana-cloudwatch-datasource/pull/407)
- chore(deps): update dependency @playwright/test to v1.58.0 in [#391](https://github.com/grafana/grafana-cloudwatch-datasource/pull/391)
- chore(deps): update dependency @grafana/plugin-e2e to v3.2.1 in [#403](https://github.com/grafana/grafana-cloudwatch-datasource/pull/403)
- chore(deps): update dependency @grafana/scenes to v6.52.12 in [#402](https://github.com/grafana/grafana-cloudwatch-datasource/pull/402)
- fix(deps): update module github.com/aws/aws-sdk-go-v2/service/ec2 to v1.281.0 in [#400](https://github.com/grafana/grafana-cloudwatch-datasource/pull/400)
- DataSources: Use UID instead of internal ID for resource routes in [#373](https://github.com/grafana/grafana-cloudwatch-datasource/pull/373)
- fix(deps): update dependency @grafana/aws-sdk to ^0.9.0 in [#399](https://github.com/grafana/grafana-cloudwatch-datasource/pull/399)
- chore(deps): update dependency @grafana/plugin-e2e to v3.2.0 in [#395](https://github.com/grafana/grafana-cloudwatch-datasource/pull/395)
- chore(deps): update dependency prettier to v3.8.1 in [#388](https://github.com/grafana/grafana-cloudwatch-datasource/pull/388)
- chore(deps): update dependency sass to v1.97.3 in [#389](https://github.com/grafana/grafana-cloudwatch-datasource/pull/389)
- fix(deps): update module github.com/aws/aws-sdk-go-v2/service/ec2 to v1.280.0 in [#394](https://github.com/grafana/grafana-cloudwatch-datasource/pull/394)
- chore(deps): update typescript-eslint monorepo to v8.53.1 in [#386](https://github.com/grafana/grafana-cloudwatch-datasource/pull/386)
- chore(deps): update grafana/grafana-enterprise:latest docker digest to 9dedb4a in [#393](https://github.com/grafana/grafana-cloudwatch-datasource/pull/393)
- chore(deps): update dependency @swc/core to v1.15.10 in [#385](https://github.com/grafana/grafana-cloudwatch-datasource/pull/385)
- chore(deps): update grafana/grafana-enterprise:latest docker digest to 94740c0 in [#392](https://github.com/grafana/grafana-cloudwatch-datasource/pull/392)
- chore(deps): update dependency @testing-library/react to v16.3.2 in [#383](https://github.com/grafana/grafana-cloudwatch-datasource/pull/383)
- chore(deps): update dependency @grafana/scenes to v6.52.11 in [#390](https://github.com/grafana/grafana-cloudwatch-datasource/pull/390)
- fix(deps): update module github.com/aws/aws-sdk-go-v2/service/ec2 to v1.279.2 in [#387](https://github.com/grafana/grafana-cloudwatch-datasource/pull/387)
- chore(deps): update dependency @types/node to v24.10.9 in [#382](https://github.com/grafana/grafana-cloudwatch-datasource/pull/382)
- chore(deps): update grafana/plugin-ci-workflows/ci-cd-workflows action to v6.1.0 in [#384](https://github.com/grafana/grafana-cloudwatch-datasource/pull/384)
- chore(deps): update dependency prettier to v3.8.0 in [#375](https://github.com/grafana/grafana-cloudwatch-datasource/pull/375)
- chore(deps): update grafana/plugin-ci-workflows/ci-cd-workflows action to v6.0.0 in [#378](https://github.com/grafana/grafana-cloudwatch-datasource/pull/378)
- chore(deps): update actions/checkout action to v6 in [#357](https://github.com/grafana/grafana-cloudwatch-datasource/pull/357)
- chore(deps): update node.js to v24 in [#364](https://github.com/grafana/grafana-cloudwatch-datasource/pull/364)
- chore(deps): update dependency @grafana/scenes to v6.52.10 in [#381](https://github.com/grafana/grafana-cloudwatch-datasource/pull/381)
- chore(deps): update dependency @grafana/scenes to v6.52.9 in [#380](https://github.com/grafana/grafana-cloudwatch-datasource/pull/380)
- chore(deps): update dependency @grafana/plugin-e2e to v3.1.4 in [#379](https://github.com/grafana/grafana-cloudwatch-datasource/pull/379)
- chore(deps): update dependency swc-loader to v0.2.7 in [#372](https://github.com/grafana/grafana-cloudwatch-datasource/pull/372)
- chore(deps): update typescript-eslint monorepo to v8.53.0 in [#240](https://github.com/grafana/grafana-cloudwatch-datasource/pull/240)
- fix(deps): update go patch updates in [#374](https://github.com/grafana/grafana-cloudwatch-datasource/pull/374)
- chore(deps): update dependency eslint-plugin-jsdoc to v61.7.1 in [#365](https://github.com/grafana/grafana-cloudwatch-datasource/pull/365)
- chore(deps): update dependency @grafana/scenes to v6.52.8 in [#371](https://github.com/grafana/grafana-cloudwatch-datasource/pull/371)
- chore(deps): update dependency sass to v1.97.2 in [#287](https://github.com/grafana/grafana-cloudwatch-datasource/pull/287)
- chore(deps): update dependency @grafana/plugin-e2e to v3.1.3 in [#370](https://github.com/grafana/grafana-cloudwatch-datasource/pull/370)
- chore(deps): update actions/setup-node digest to 6044e13 in [#369](https://github.com/grafana/grafana-cloudwatch-datasource/pull/369)
- chore(deps): update dependency @grafana/plugin-e2e to v3.1.2 in [#367](https://github.com/grafana/grafana-cloudwatch-datasource/pull/367)
- chore(deps): update dependency glob to v13 in [#362](https://github.com/grafana/grafana-cloudwatch-datasource/pull/362)
- chore(deps): update dependency eslint-plugin-jsdoc to v61 in [#360](https://github.com/grafana/grafana-cloudwatch-datasource/pull/360)
- chore(deps): update dependency @grafana/plugin-e2e to v3 in [#359](https://github.com/grafana/grafana-cloudwatch-datasource/pull/359)
- chore(deps): update dependency @grafana/eslint-config to v9 in [#358](https://github.com/grafana/grafana-cloudwatch-datasource/pull/358)
- chore(deps): update yarn to v4.12.0 in [#354](https://github.com/grafana/grafana-cloudwatch-datasource/pull/354)
- fix(deps): update dependency @grafana/plugin-ui to ^0.12.0 in [#356](https://github.com/grafana/grafana-cloudwatch-datasource/pull/356)
- fix(deps): update aws-sdk-go-v2 monorepo in [#355](https://github.com/grafana/grafana-cloudwatch-datasource/pull/355)
- chore(deps): update swc monorepo in [#267](https://github.com/grafana/grafana-cloudwatch-datasource/pull/267)
- chore(deps): update dependency webpack to v5.104.1 in [#330](https://github.com/grafana/grafana-cloudwatch-datasource/pull/330)
- chore(deps): update dependency prettier to v3.7.4 in [#352](https://github.com/grafana/grafana-cloudwatch-datasource/pull/352)
- chore(deps): update dependency @types/node to v22.19.3 in [#277](https://github.com/grafana/grafana-cloudwatch-datasource/pull/277)
- chore(deps): update dependency @playwright/test to v1.57.0 in [#350](https://github.com/grafana/grafana-cloudwatch-datasource/pull/350)
- chore(deps): update dependency @grafana/scenes to v6.52.1 in [#349](https://github.com/grafana/grafana-cloudwatch-datasource/pull/349)
- fix(deps): update module github.com/aws/aws-sdk-go-v2/service/oam to v1.23.10 in [#348](https://github.com/grafana/grafana-cloudwatch-datasource/pull/348)
- chore(deps): update eslint monorepo to v9.39.2 in [#329](https://github.com/grafana/grafana-cloudwatch-datasource/pull/329)
- chore(deps): update dependency jest to v30.2.0 in [#351](https://github.com/grafana/grafana-cloudwatch-datasource/pull/351)
- chore(deps): update actions/create-github-app-token digest to 29824e6 in [#345](https://github.com/grafana/grafana-cloudwatch-datasource/pull/345)
- use prod environment for cd workflow in [#342](https://github.com/grafana/grafana-cloudwatch-datasource/pull/342)
- chore(deps): update grafana/grafana-enterprise:latest docker digest to 703b4a3 in [#347](https://github.com/grafana/grafana-cloudwatch-datasource/pull/347)
- chore(deps): update actions/checkout digest to 93cb6ef in [#344](https://github.com/grafana/grafana-cloudwatch-datasource/pull/344)
- chore(deps): update dependency @testing-library/react to v16.3.1 in [#327](https://github.com/grafana/grafana-cloudwatch-datasource/pull/327)
- chore(deps): update actions/setup-node digest to 395ad32 in [#346](https://github.com/grafana/grafana-cloudwatch-datasource/pull/346)
- chore(deps): update dependency terser-webpack-plugin to v5.3.16 in [#328](https://github.com/grafana/grafana-cloudwatch-datasource/pull/328)
- chore(deps): update module golang.org/x/crypto to v0.45.0 [security] in [#303](https://github.com/grafana/grafana-cloudwatch-datasource/pull/303)
- chore(deps): update dependency @eslint/eslintrc to v3.3.3 in [#343](https://github.com/grafana/grafana-cloudwatch-datasource/pull/343)
- Update to use self-hosted renovate and remove dependabot in [#341](https://github.com/grafana/grafana-cloudwatch-datasource/pull/341)

## 12.4.2

- Update grafana-aws-sdk to 1.4.2 in [#337](https://github.com/grafana/grafana-cloudwatch-datasource/pull/337)
- Mark missing default region error downstream in [#333](https://github.com/grafana/grafana-cloudwatch-datasource/pull/333)
- Chore: fix error source for some query errors in [#331](https://github.com/grafana/grafana-cloudwatch-datasource/pull/331)
- Chore: bump js-yaml from 3.14.1 to 3.14.2 in [#326](https://github.com/grafana/grafana-cloudwatch-datasource/pull/326)
- Chore: bump golang.org/x/sync from 0.18.0 to 0.19.0 in [#325](https://github.com/grafana/grafana-cloudwatch-datasource/pull/325)
- Chore: bump github.com/aws/smithy-go from 1.23.2 to 1.24.0 in [#324](https://github.com/grafana/grafana-cloudwatch-datasource/pull/324)
- chore(deps): update dependency @grafana/plugin-e2e to v2.2.3 in [#243](https://github.com/grafana/grafana-cloudwatch-datasource/pull/243)

## 12.4.1

- Chore: bump github.com/grafana/grafana-plugin-sdk-go from 0.283.0 to 0.284.0 in [#308](https://github.com/grafana/grafana-cloudwatch-datasource/pull/308)
- Chore: bump github.com/grafana/grafana-aws-sdk from 1.3.1 to 1.4.0 in [#311](https://github.com/grafana/grafana-cloudwatch-datasource/pull/311)
- revert skip dev image for e2e tests in [#309](https://github.com/grafana/grafana-cloudwatch-datasource/pull/309)
- Chore: bump tar from 7.5.1 to 7.5.2 in [#317](https://github.com/grafana/grafana-cloudwatch-datasource/pull/317)
- update ci-cd workflows to v4.3.0 in [#313](https://github.com/grafana/grafana-cloudwatch-datasource/pull/313)

## 12.4.0

- Chore: bump github.com/grafana/grafana-plugin-sdk-go from 0.282.0 to 0.283.0 in [#305](https://github.com/grafana/grafana-cloudwatch-datasource/pull/305)
- CloudWatch Logs: Hide internal logs field in [#299](https://github.com/grafana/grafana-cloudwatch-datasource/pull/299)
- ConfigEditor: add links to data source docs in [#291](https://github.com/grafana/grafana-cloudwatch-datasource/pull/291)
- Chore: bump github.com/grafana/grafana-plugin-sdk-go from 0.281.0 to 0.282.0 in [#301](https://github.com/grafana/grafana-cloudwatch-datasource/pull/301)
- Chore: bump the aws-sdk-go-v2 group with 4 updates in [#300](https://github.com/grafana/grafana-cloudwatch-datasource/pull/300)
- chore(deps): update module golang.org/x/crypto to v0.43.0 [security] in [#294](https://github.com/grafana/grafana-cloudwatch-datasource/pull/294)
- Metrics: Make match exact toggle false by default in [#283](https://github.com/grafana/grafana-cloudwatch-datasource/pull/283)
- Log anomalies: Update docs, add anomaly command to language support in [#280](https://github.com/grafana/grafana-cloudwatch-datasource/pull/280)
- CloudWatch Logs: Limit CloudWatch logs queries to use logGroupIdentifiers only for monitoring accounts in [#273](https://github.com/grafana/grafana-cloudwatch-datasource/pull/273)
- Chore: bump @typescript-eslint/parser from 8.46.2 to 8.46.3 in the npm-patch-dev-dependencies group in [#292](https://github.com/grafana/grafana-cloudwatch-datasource/pull/292)
- Chore: bump @typescript-eslint/parser from 8.45.0 to 8.46.2 in [#290](https://github.com/grafana/grafana-cloudwatch-datasource/pull/290)
- Chore: bump the aws-sdk-go-v2 group with 6 updates in [#289](https://github.com/grafana/grafana-cloudwatch-datasource/pull/289)
- Chore: bump the npm-patch-dev-dependencies group with 2 updates in [#288](https://github.com/grafana/grafana-cloudwatch-datasource/pull/288)
- Chore: bump github.com/aws/smithy-go from 1.23.1 to 1.23.2 in [#286](https://github.com/grafana/grafana-cloudwatch-datasource/pull/286)
- Docs: Fix dead links and replace X-ray with Application Signals references in [#284](https://github.com/grafana/grafana-cloudwatch-datasource/pull/284)
- Chore: bump sass from 1.89.2 to 1.93.2 in [#285](https://github.com/grafana/grafana-cloudwatch-datasource/pull/285)
- Add local documentation infrastructure in [#235](https://github.com/grafana/grafana-cloudwatch-datasource/pull/235)
- Chore: bump golang.org/x/sync from 0.17.0 to 0.18.0 in [#282](https://github.com/grafana/grafana-cloudwatch-datasource/pull/282)
- Chore: bump jest-environment-jsdom from 30.0.5 to 30.2.0 in [#275](https://github.com/grafana/grafana-cloudwatch-datasource/pull/275)
- fix(deps): update aws-sdk-go-v2 monorepo in [#241](https://github.com/grafana/grafana-cloudwatch-datasource/pull/241)
- chore(deps): pin dependencies in [#239](https://github.com/grafana/grafana-cloudwatch-datasource/pull/239)
- Publish to every environment on Cloud and add on-prem promotion in [#266](https://github.com/grafana/grafana-cloudwatch-datasource/pull/266)
- Chore: bump @eslint/js from 9.36.0 to 9.38.0 in [#272](https://github.com/grafana/grafana-cloudwatch-datasource/pull/272)
- Chore: bump @types/node from 22.18.12 to 22.18.13 in the npm-patch-dev-dependencies group in [#270](https://github.com/grafana/grafana-cloudwatch-datasource/pull/270)
- Chore: bump @grafana/scenes from 6.42.2 to 6.42.3 in [#269](https://github.com/grafana/grafana-cloudwatch-datasource/pull/269)
- Chore: bump @playwright/test from 1.55.1 to 1.56.1 in [#264](https://github.com/grafana/grafana-cloudwatch-datasource/pull/264)
- Chore: bump @grafana/plugin-ui from 0.10.10 to 0.11.1 in [#265](https://github.com/grafana/grafana-cloudwatch-datasource/pull/265)
- Chore: bump the npm-patch-dev-dependencies group with 4 updates in [#261](https://github.com/grafana/grafana-cloudwatch-datasource/pull/261)
- Chore: bump @grafana/scenes from 6.13.0 to 6.42.2 in [#262](https://github.com/grafana/grafana-cloudwatch-datasource/pull/262)
- Chore: bump the aws-sdk-go-v2 group with 3 updates in [#260](https://github.com/grafana/grafana-cloudwatch-datasource/pull/260)
- Chore: bump the aws-sdk-go-v2 group across 1 directory with 6 updates in [#204](https://github.com/grafana/grafana-cloudwatch-datasource/pull/204)
- Chore: bump actions/setup-node from 5 to 6 in [#234](https://github.com/grafana/grafana-cloudwatch-datasource/pull/234)
- Chore: bump eslint-plugin-jsdoc from 54.7.0 to 60.5.0 in [#256](https://github.com/grafana/grafana-cloudwatch-datasource/pull/256)
- Chore: bump @grafana/aws-sdk from 0.7.1 to 0.8.2 in [#254](https://github.com/grafana/grafana-cloudwatch-datasource/pull/254)

## 12.3.0

- Feature: Support Log Anomalies queries in [#257](https://github.com/grafana/grafana-cloudwatch-datasource/pull/257)
- Feature: Add tracking for logs anomalies in [#258](https://github.com/grafana/grafana-cloudwatch-datasource/pull/258)
- Chore: bump eslint from 9.36.0 to 9.37.0 in [#253](https://github.com/grafana/grafana-cloudwatch-datasource/pull/253)

## 12.2.0

- Logs: Don't add console link to every field in the logs response in [#238](https://github.com/grafana/grafana-cloudwatch-datasource/pull/238)
- Add issue workflows and templates in [#108](https://github.com/grafana/grafana-cloudwatch-datasource/pull/108)
- Update dependabot groups in [#186](https://github.com/grafana/grafana-cloudwatch-datasource/pull/186)
- Add syntax highlighting and autocomplete for logs diff command in [#185](https://github.com/grafana/grafana-cloudwatch-datasource/pull/185)
- Refactor logs language tests in [#184](https://github.com/grafana/grafana-cloudwatch-datasource/pull/184)
- Upgrade yarn to v4.10.3 in [#203](https://github.com/grafana/grafana-cloudwatch-datasource/pull/203)
- Update gitignore for yarn files in [#215](https://github.com/grafana/grafana-cloudwatch-datasource/pull/215)
- CD: Publish Github release directly, skipping draft in [#179](https://github.com/grafana/grafana-cloudwatch-datasource/pull/179)
- Use the correct metric name for errors per function panel in the AWS Lambda sample dashboard in [#160](https://github.com/grafana/grafana-cloudwatch-datasource/pull/160)
- Bump transitive dep brace-expansion to 1.1.12 and 2.0.2 in [#245](https://github.com/grafana/grafana-cloudwatch-datasource/pull/245)
- Chore: bump the npm-patch-dev-dependencies group with 4 updates in [#251](https://github.com/grafana/grafana-cloudwatch-datasource/pull/251)
- Chore: bump github.com/grafana/grafana-aws-sdk from 1.3.0 to 1.3.1 in [#249](https://github.com/grafana/grafana-cloudwatch-datasource/pull/249)
- Chore: bump @testing-library/jest-dom from 6.6.4 to 6.9.1 in [#232](https://github.com/grafana/grafana-cloudwatch-datasource/pull/232)
- Chore: bump github.com/grafana/grafana-aws-sdk from 1.3.0 to 1.3.1 in [#249](https://github.com/grafana/grafana-cloudwatch-datasource/pull/249)
- Chore: bump @testing-library/jest-dom from 6.6.4 to 6.9.1 in [#232](https://github.com/grafana/grafana-cloudwatch-datasource/pull/232)
- Chore: bump github.com/aws/smithy-go from 1.23.0 to 1.23.1 in [#246](https://github.com/grafana/grafana-cloudwatch-datasource/pull/246)
- Chore: bump github.com/grafana/grafana-plugin-sdk-go from 0.280.0 to 0.281.0 in [#236](https://github.com/grafana/grafana-cloudwatch-datasource/pull/236)
- Chore: bump @types/node from 22.18.9 to 22.18.10 in [#231](https://github.com/grafana/grafana-cloudwatch-datasource/pull/231)
- Chore: bump @types/node from 22.18.8 to 22.18.9 in [#228](https://github.com/grafana/grafana-cloudwatch-datasource/pull/228)
- Chore: bump @typescript-eslint/eslint-plugin from 8.37.0 to 8.45.0 in [#226](https://github.com/grafana/grafana-cloudwatch-datasource/pull/226)
- Chore: bump the npm-patch-dev-dependencies group with 3 updates in [#224](https://github.com/grafana/grafana-cloudwatch-datasource/pull/224)
- Chore: bump typescript from 5.8.3 to 5.9.2 in [#222](https://github.com/grafana/grafana-cloudwatch-datasource/pull/222)
- Chore: bump @typescript-eslint/parser from 8.42.0 to 8.44.1 in [#221](https://github.com/grafana/grafana-cloudwatch-datasource/pull/221)
- Chore: bump @grafana/plugin-ui from 0.10.9 to 0.10.10 in [#218](https://github.com/grafana/grafana-cloudwatch-datasource/pull/218)
- Chore: bump eslint from 9.31.0 to 9.36.0 in [#217](https://github.com/grafana/grafana-cloudwatch-datasource/pull/217)
- Chore: bump eslint-plugin-jsdoc from 51.4.1 to 54.5.0 in [#214](https://github.com/grafana/grafana-cloudwatch-datasource/pull/214)
- Chore: bump @eslint/js from 9.34.0 to 9.36.0 in [#212](https://github.com/grafana/grafana-cloudwatch-datasource/pull/212)
- Chore: bump the npm-patch-dev-dependencies group with 3 updates in [#211](https://github.com/grafana/grafana-cloudwatch-datasource/pull/211)
- Chore: bump @playwright/test from 1.54.2 to 1.55.1 in [#210](https://github.com/grafana/grafana-cloudwatch-datasource/pull/210)
- Chore: bump github.com/grafana/grafana-aws-sdk from 1.2.0 to 1.3.0 in [#208](https://github.com/grafana/grafana-cloudwatch-datasource/pull/208)
- Chore: bump github.com/grafana/grafana-plugin-sdk-go from 0.279.0 to 0.280.0 in [#206](https://github.com/grafana/grafana-cloudwatch-datasource/pull/206)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/cloudwatch from 1.50.0 to 1.50.1 in [#201](https://github.com/grafana/grafana-cloudwatch-datasource/pull/201)
- Chore: bump actions/checkout from 4 to 5 in [#200](https://github.com/grafana/grafana-cloudwatch-datasource/pull/200)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/cloudwatch from 1.49.3 to 1.50.0 in [#199](https://github.com/grafana/grafana-cloudwatch-datasource/pull/199)
- Chore: bump @typescript-eslint/parser from 8.37.0 to 8.42.0 in [#196](https://github.com/grafana/grafana-cloudwatch-datasource/pull/196)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/ec2 from 1.251.0 to 1.251.2 in [#195](https://github.com/grafana/grafana-cloudwatch-datasource/pull/195)
- Chore: bump actions/checkout from 4 to 5 in [#126](https://github.com/grafana/grafana-cloudwatch-datasource/pull/126)
- Chore: bump actions/setup-node from 4 to 5 in [#171](https://github.com/grafana/grafana-cloudwatch-datasource/pull/171)
- Chore: bump @swc/core from 1.13.3 to 1.13.5 in [#194](https://github.com/grafana/grafana-cloudwatch-datasource/pull/194)
- Chore: bump @eslint/js from 9.32.0 to 9.34.0 in [#193](https://github.com/grafana/grafana-cloudwatch-datasource/pull/193)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/resourcegroupstaggingapi from 1.30.3 to 1.30.4 in [#192](https://github.com/grafana/grafana-cloudwatch-datasource/pull/192)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/ec2 from 1.250.0 to 1.251.0 in [#191](https://github.com/grafana/grafana-cloudwatch-datasource/pull/191)
- Chore: bump @grafana/eslint-config from 8.1.0 to 8.2.0 in [#137](https://github.com/grafana/grafana-cloudwatch-datasource/pull/137)
- Chore: bump @types/node from 22.17.0 to 22.18.1 in [#190](https://github.com/grafana/grafana-cloudwatch-datasource/pull/190)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/oam from 1.22.2 to 1.22.3 in [#189](https://github.com/grafana/grafana-cloudwatch-datasource/pull/189)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs from 1.57.3 to 1.57.4 in [#188](https://github.com/grafana/grafana-cloudwatch-datasource/pull/188)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/ec2 from 1.249.0 to 1.250.0 in [#187](https://github.com/grafana/grafana-cloudwatch-datasource/pull/187)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/oam from 1.22.1 to 1.22.2 in [#183](https://github.com/grafana/grafana-cloudwatch-datasource/pull/183)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs from 1.57.1 to 1.57.3 in [#182](https://github.com/grafana/grafana-cloudwatch-datasource/pull/182)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/resourcegroupstaggingapi from 1.30.2 to 1.30.3 in [#181](https://github.com/grafana/grafana-cloudwatch-datasource/pull/181)
- Chore: bump github.com/prometheus/client_golang from 1.23.0 to 1.23.2 in [#176](https://github.com/grafana/grafana-cloudwatch-datasource/pull/176)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/ec2 from 1.248.0 to 1.249.0 in [#178](https://github.com/grafana/grafana-cloudwatch-datasource/pull/178)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/cloudwatch from 1.49.1 to 1.49.3 in [#180](https://github.com/grafana/grafana-cloudwatch-datasource/pull/180)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/oam from 1.21.3 to 1.22.1 in [#175](https://github.com/grafana/grafana-cloudwatch-datasource/pull/175)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/resourcegroupstaggingapi from 1.30.1 to 1.30.2 in [#173](https://github.com/grafana/grafana-cloudwatch-datasource/pull/173)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/cloudwatch from 1.48.2 to 1.49.1 in [#174](https://github.com/grafana/grafana-cloudwatch-datasource/pull/174)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/ec2 from 1.247.1 to 1.248.0 in [#172](https://github.com/grafana/grafana-cloudwatch-datasource/pull/172)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/ec2 from 1.245.2 to 1.247.1 in [#169](https://github.com/grafana/grafana-cloudwatch-datasource/pull/169)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/resourcegroupstaggingapi from 1.29.2 to 1.30.1 in [#170](https://github.com/grafana/grafana-cloudwatch-datasource/pull/170)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs from 1.56.2 to 1.57.1 in [#168](https://github.com/grafana/grafana-cloudwatch-datasource/pull/168)
- Chore: bump github.com/aws/aws-sdk-go-v2 from 1.38.2 to 1.38.3 in [#161](https://github.com/grafana/grafana-cloudwatch-datasource/pull/161)
- Chore: bump golang.org/x/sync from 0.16.0 to 0.17.0 in [#162](https://github.com/grafana/grafana-cloudwatch-datasource/pull/162)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/cloudwatch from 1.48.0 to 1.48.2 in [#156](https://github.com/grafana/grafana-cloudwatch-datasource/pull/156)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/oam from 1.21.2 to 1.21.3 in [#157](https://github.com/grafana/grafana-cloudwatch-datasource/pull/157)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/ec2 from 1.243.0 to 1.245.1 in [#155](https://github.com/grafana/grafana-cloudwatch-datasource/pull/155)
- Chore: bump github.com/stretchr/testify from 1.10.0 to 1.11.0 in [#153](https://github.com/grafana/grafana-cloudwatch-datasource/pull/153)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs from 1.56.0 to 1.56.2 in [#152](https://github.com/grafana/grafana-cloudwatch-datasource/pull/152)

## 12.1.3

- Add clusterId to dimension list for AWS/ElastiCache namespace [#151](https://github.com/grafana/grafana-cloudwatch-datasource/pull/151)
- Chore: bump github.com/grafana/grafana-plugin-sdk-go from 0.278.0 to 0.279.0 in [#149](https://github.com/grafana/grafana-cloudwatch-datasource/pull/149)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/oam from 1.21.0 to 1.21.2 in [#147](https://github.com/grafana/grafana-cloudwatch-datasource/pull/147)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/resourcegroupstaggingapi from 1.29.0 to 1.29.2 in [#148](https://github.com/grafana/grafana-cloudwatch-datasource/pull/148)
- Chore: bump github.com/grafana/grafana-aws-sdk from 1.1.0 to 1.1.1 in [#146](https://github.com/grafana/grafana-cloudwatch-datasource/pull/146)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs from 1.54.1 to 1.56.0 in [#143](https://github.com/grafana/grafana-cloudwatch-datasource/pull/143)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/oam from 1.20.0 to 1.21.0 in [#139](https://github.com/grafana/grafana-cloudwatch-datasource/pull/139)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/resourcegroupstaggingapi from 1.27.1 to 1.29.0 in [#141](https://github.com/grafana/grafana-cloudwatch-datasource/pull/141)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/ec2 from 1.239.0 to 1.243.0 in [#142](https://github.com/grafana/grafana-cloudwatch-datasource/pull/142)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/cloudwatch from 1.46.1 to 1.48.0 in [#138](https://github.com/grafana/grafana-cloudwatch-datasource/pull/138)
- Chore: bump webpack from 5.100.2 to 5.101.0 in [#134](https://github.com/grafana/grafana-cloudwatch-datasource/pull/134)
- Chore: bump @types/node from 22.16.5 to 22.17.0 in [#135](https://github.com/grafana/grafana-cloudwatch-datasource/pull/135)
- Chore: bump @eslint/js from 9.31.0 to 9.32.0 in [#114](https://github.com/grafana/grafana-cloudwatch-datasource/pull/114)

## 12.1.2

- CloudWatch: Fix logs query requestId to prevent setting undefined-logs as a requestId in [#131](https://github.com/grafana/grafana-cloudwatch-datasource/pull/131)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/oam from 1.19.1 to 1.20.0 in [#127](https://github.com/grafana/grafana-cloudwatch-datasource/pull/127)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/ec2 from 1.237.0 to 1.239.0 in [#125](https://github.com/grafana/grafana-cloudwatch-datasource/pull/125)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs from 1.54.0 to 1.54.1 in [#123](https://github.com/grafana/grafana-cloudwatch-datasource/pull/123)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/oam from 1.19.0 to 1.19.1 in [#124](https://github.com/grafana/grafana-cloudwatch-datasource/pull/124)
- Chore: bump github.com/prometheus/client_golang from 1.22.0 to 1.23.0 in [#122](https://github.com/grafana/grafana-cloudwatch-datasource/pull/122)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/resourcegroupstaggingapi from 1.26.7 to 1.27.1 in [#121](https://github.com/grafana/grafana-cloudwatch-datasource/pull/121)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/cloudwatch from 1.45.4 to 1.46.1 in [#120](https://github.com/grafana/grafana-cloudwatch-datasource/pull/120)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs from 1.53.1 to 1.54.0 in [#118](https://github.com/grafana/grafana-cloudwatch-datasource/pull/118)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/ec2 from 1.235.0 to 1.237.0 in [#116](https://github.com/grafana/grafana-cloudwatch-datasource/pull/116)
- Chore: bump github.com/aws/aws-sdk-go-v2 from 1.37.0 to 1.37.2 in [#119](https://github.com/grafana/grafana-cloudwatch-datasource/pull/119)
- Chore: bump github.com/aws/aws-sdk-go-v2/service/oam from 1.18.4 to 1.19.0 in [#115](https://github.com/grafana/grafana-cloudwatch-datasource/pull/115)
- Append query type to the request id in [#112](https://github.com/grafana/grafana-cloudwatch-datasource/pull/112)
- Dependencies: Update grafana/aws-sdk-go with sts enpoint bugfix in [#96](https://github.com/grafana/grafana-cloudwatch-datasource/pull/96)
- Chore: bump @grafana/plugin-e2e from 2.1.7 to 2.1.8 in [#110](https://github.com/grafana/grafana-cloudwatch-datasource/pull/110)
- Chore: bump @playwright/test from 1.54.1 to 1.54.2 in [#109](https://github.com/grafana/grafana-cloudwatch-datasource/pull/109)

## 12.1.1

- Chore: bump jest-environment-jsdom from 30.0.4 to 30.0.5 by @dependabot[bot] in https://github.com/grafana/grafana-cloudwatch-datasource/pull/89
- Chore: bump @swc/core from 1.13.1 to 1.13.2 by @dependabot[bot] in https://github.com/grafana/grafana-cloudwatch-datasource/pull/90
- Chore: bump jest from 30.0.4 to 30.0.5 by @dependabot[bot] in https://github.com/grafana/grafana-cloudwatch-datasource/pull/88
- Chore: bump @testing-library/jest-dom from 6.6.3 to 6.6.4 by @dependabot[bot] in https://github.com/grafana/grafana-cloudwatch-datasource/pull/97
- Fix dependabot ignore location for npm dependencies by @kevinwcyu in https://github.com/grafana/grafana-cloudwatch-datasource/pull/94
- Chore: bump @swc/core from 1.13.2 to 1.13.3 by @dependabot[bot] in https://github.com/grafana/grafana-cloudwatch-datasource/pull/99
- Chore: bump @grafana/plugin-ui from 0.10.7 to 0.10.8 by @dependabot[bot] in https://github.com/grafana/grafana-cloudwatch-datasource/pull/100
- Chore: bump github.com/aws/aws-sdk-go-v2/service/oam from 1.18.3 to 1.18.4 by @dependabot[bot] in https://github.com/grafana/grafana-cloudwatch-datasource/pull/83
- Chore: bump github.com/aws/aws-sdk-go-v2/service/resourcegroupstaggingapi from 1.26.6 to 1.26.7 by @dependabot[bot] in https://github.com/grafana/grafana-cloudwatch-datasource/pull/84
- Chore: bump github.com/aws/aws-sdk-go-v2/service/cloudwatch from 1.45.3 to 1.45.4 by @dependabot[bot] in https://github.com/grafana/grafana-cloudwatch-datasource/pull/87
- Chore: bump github.com/aws/aws-sdk-go-v2/service/cloudwatchlogs from 1.51.0 to 1.53.1 by @dependabot[bot] in https://github.com/grafana/grafana-cloudwatch-datasource/pull/103
- Chore: bump github.com/grafana/grafana-aws-sdk from 1.0.4 to 1.1.0 by @dependabot[bot] in https://github.com/grafana/grafana-cloudwatch-datasource/pull/102
- Chore: bump github.com/aws/smithy-go from 1.22.4 to 1.22.5 by @dependabot[bot] in https://github.com/grafana/grafana-cloudwatch-datasource/pull/101
- Chore: bump github.com/aws/aws-sdk-go-v2/service/ec2 from 1.231.0 to 1.235.0 by @dependabot[bot] in https://github.com/grafana/grafana-cloudwatch-datasource/pull/105
- Fix handling region for legacy alerts by @iwysiu in https://github.com/grafana/grafana-cloudwatch-datasource/pull/104

## 12.1.0

- Fix: use configured default region if empty region requested by @njvrzm in [#92](https://github.com/grafana/grafana-cloudwatch-datasource/pull/92)
- CloudWatch: Clear log groups when region is changed by @iwysiu [#91](https://github.com/grafana/grafana-cloudwatch-datasource/pull/91)
- Updates from core plugin by @njvrzm in [#81](https://github.com/grafana/grafana-cloudwatch-datasource/pull/81)
- Tweak dependabot schedule by @kevinwcyu in [#93](https://github.com/grafana/grafana-cloudwatch-datasource/pull/93)
- Fix: Handle log alerts queries where the time field is not the first field by @kevinwcyu in [#79](https://github.com/grafana/grafana-cloudwatch-datasource/pull/79)
- Set accountId to undefined if not monitoring account by @idastambuk in [#58](https://github.com/grafana/grafana-cloudwatch-datasource/pull/58)
- Dependabot updates:
- Chore: bump github.com/aws/aws-sdk-go-v2/service/ec2 from 1.230.0 to 1.231.0 (#80)
- Chore: bump eslint-config-prettier from 10.1.5 to 10.1.8 (#77)
- Chore: bump @types/node from 22.16.4 to 22.16.5 (#76)
- Chore: bump @grafana/plugin-e2e from 2.1.6 to 2.1.7 (#75)
- Chore: bump @swc/core from 1.13.0 to 1.13.1 (#74)
- Chore: bump @playwright/test from 1.53.2 to 1.54.1 (#72)
- Chore: bump @typescript-eslint/eslint-plugin from 8.35.0 to 8.37.0 (#73)
- Chore: bump @swc/core from 1.12.14 to 1.13.0 (#71)
- Chore: bump webpack from 5.99.9 to 5.100.2 (#70)
- Chore: bump eslint from 9.29.0 to 9.31.0 (#69)
- Chore: bump @swc/jest from 0.2.38 to 0.2.39 (#67)
- Remove @types/testing-library\_\_jest-dom (#65)
- Chore: bump eslint-plugin-jsdoc from 50.6.17 to 51.4.1 (#66)
- Chore: bump @typescript-eslint/parser from 8.35.0 to 8.37.0 (#64)
- Chore: bump @grafana/eslint-config from 8.0.0 to 8.1.0 (#68)
- Chore: bump @eslint/js from 9.29.0 to 9.31.0 (#61)
- Chore: bump @types/node from 22.15.35 to 22.16.4 (#63) Chore: bump @grafana/plugin-e2e from 2.1.3 to 2.1.6 (#62)
- Chore: bump @types/jest from 29.5.14 to 30.0.0 (#60)
- Chore: bump @swc/core from 1.12.7 to 1.12.14 (#59)
- Chore: bump jest-environment-jsdom from 29.7.0 to 30.0.0 (#50)
- Chore: bump jest from 30.0.0 to 30.0.4 (#56)
- Chore: bump glob from 11.0.2 to 11.0.3 (#52)
- Chore: bump @stylistic/eslint-plugin-ts from 4.4.0 to 4.4.1 (#57)
- Chore: bump @playwright/test from 1.53.1 to 1.53.2 (#54)
- Chore: bump jest from 29.7.0 to 30.0.0 (#55)
- Chore: bump @typescript-eslint/eslint-plugin from 8.32.1 to 8.35.0 (#53)

## 12.0.5

- Fix PDC transport issue & bump grafana-aws-sdk in [#37](https://github.com/grafana/grafana-cloudwatch-datasource/pull/34)

## 12.0.4

- Fix externalID handling by @njvrzm in [#34](https://github.com/grafana/grafana-cloudwatch-datasource/pull/34)
- Add missing regions to constants by @idastambuk in [#31](https://github.com/grafana/grafana-cloudwatch-datasource/pull/31)
- Improve instance attribute variable query editor by @idastambuk in [#32]https://github.com/grafana/grafana-cloudwatch-datasource/pull/32)
- Chore: add dependabot by @idastambuk in [#22](https://github.com/grafana/grafana-cloudwatch-datasource/pull/22)
- Dependency updates:
  - Chore: Migrate to eslintv9 and bump the node-dependency group with 41 updates by @dependabot in [#24](https://github.com/grafana/grafana-cloudwatch-datasource/pull/24)
  - Bump the all-go-dependencies group with 7 updates by @dependabot in [#23](https://github.com/grafana/grafana-cloudwatch-datasource/pull/23)

## 12.0.3

- Externalization: bump grafana-aws-sdk for assume role fix, bump plugin-sdk-go for good measure [#21](https://github.com/grafana/grafana-cloudwatch-datasource/pull/21)
-

## 12.0.2

- Externalization: Fix runtime jsx configuration in [#18](https://github.com/grafana/grafana-cloudwatch-datasource/pull/18)

## 12.0.1

- Fix: Bump grafana-aws-sdk for v2 auth fix in [#14](https://github.com/grafana/grafana-cloudwatch-datasource/pull/14)

## 12.0.0

- Initial release

## 1.0.0 (Unreleased)
