# Tests in a real org

Pages built the way a team would build them, on Salesforce sample records, and a script that uses
them in Chrome. Run them in a scratch org made with `"hasSampleData": true`, never in production:
they change deals and create cases.

```bash
sf project deploy start --source-dir force-app --target-org my-scratch
cd org-tests
sf project deploy start --source-dir main --target-org my-scratch
node run.mjs store my-scratch /tmp 1360
```

Pages: `store`, `service`, `sales`, `industry`, `flow`. The last number is the window width; use 375
for a phone.
