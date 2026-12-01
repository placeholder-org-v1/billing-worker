# billing-worker

A small long-running container. Every minute it works out the total of a sample invoice batch and writes one line to its log. Sample code for the Atlex full run in a test organisation; it holds no customer data and no secrets.

- `src/worker.mjs`: the worker. `npm start` runs it locally.
- `Dockerfile`: the image, on `node:20-alpine`.
- `task-definition.json`: the ECS task definition the workflow deploys.
- `.github/workflows/deploy.yml`: builds the image, pushes it to the image repository `billing-worker` and deploys it to the ECS service `billing-worker` on the cluster `sample-production`. It runs by hand only. The role to assume and the task execution role are the repository variables `DEPLOY_ROLE` and `EXECUTION_ROLE`.

The image repository, cluster, service, task definition, log group and execution role are created by the `full-run-infra` repository (`workloads/billing.tf`), tagged `environment=production`.
