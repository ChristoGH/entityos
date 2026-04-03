#!/usr/bin/env bash
#
# EntityOS — Deploy to Google Cloud Run
#
# Usage:
#   ./infra/scripts/deploy.sh PROJECT_ID REGION
#
# Example:
#   ./infra/scripts/deploy.sh my-gcp-project us-central1
#

set -euo pipefail

PROJECT_ID="${1:?Usage: deploy.sh PROJECT_ID REGION}"
REGION="${2:-us-central1}"

echo "=== EntityOS Deploy ==="
echo "Project: $PROJECT_ID"
echo "Region:  $REGION"
echo ""

# Build and push API
echo "→ Building API..."
gcloud builds submit apps/api/ \
  --project="$PROJECT_ID" \
  --tag="gcr.io/$PROJECT_ID/entityos-api:latest"

echo "→ Deploying API to Cloud Run..."
gcloud run deploy entityos-api \
  --project="$PROJECT_ID" \
  --region="$REGION" \
  --image="gcr.io/$PROJECT_ID/entityos-api:latest" \
  --platform=managed \
  --allow-unauthenticated \
  --port=8080 \
  --memory=512Mi \
  --cpu=1 \
  --min-instances=0 \
  --max-instances=10

API_URL=$(gcloud run services describe entityos-api \
  --project="$PROJECT_ID" \
  --region="$REGION" \
  --format="value(status.url)")

echo "→ API deployed: $API_URL"

# Build and push Web (inject API URL)
echo "→ Building Web..."
cd apps/web
echo "VITE_API_URL=$API_URL" > .env.production
cd ../..

gcloud builds submit apps/web/ \
  --project="$PROJECT_ID" \
  --tag="gcr.io/$PROJECT_ID/entityos-web:latest"

echo "→ Deploying Web to Cloud Run..."
gcloud run deploy entityos-web \
  --project="$PROJECT_ID" \
  --region="$REGION" \
  --image="gcr.io/$PROJECT_ID/entityos-web:latest" \
  --platform=managed \
  --allow-unauthenticated \
  --port=8080 \
  --memory=256Mi \
  --cpu=0.5 \
  --min-instances=0 \
  --max-instances=5

WEB_URL=$(gcloud run services describe entityos-web \
  --project="$PROJECT_ID" \
  --region="$REGION" \
  --format="value(status.url)")

echo ""
echo "=== EntityOS Deployed ==="
echo "Web: $WEB_URL"
echo "API: $API_URL"
echo ""
echo "Next steps:"
echo "  1. Configure Firebase Auth with Web URL as authorized domain"
echo "  2. Set secrets in Secret Manager"
echo "  3. Map custom domain if needed"
