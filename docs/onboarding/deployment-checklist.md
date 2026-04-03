# Deployment Checklist

Use this for every new deployment from the template.

## Pre-deployment

- [ ] PRD / brief completed (`docs/onboarding/current-prd.md`)
- [ ] `config/default/branding.json` updated
- [ ] `config/default/contact.json` updated
- [ ] `config/default/features.json` — feature statuses set correctly
- [ ] `config/default/roles.json` — role labels customised if needed
- [ ] Logo replaced in `/assets/placeholders/logo.svg`
- [ ] Favicon replaced in `/assets/placeholders/favicon.png`

## Cloud Setup

- [ ] Google Cloud project created
- [ ] Firebase project created and linked
- [ ] Firebase Authentication enabled (Google provider)
- [ ] Cloud Storage bucket created
- [ ] Firestore / Cloud SQL database provisioned
- [ ] Secret Manager — API keys stored
- [ ] Cloud Run services created (web, api)

## Backend

- [ ] `.env` populated with all required values
- [ ] Firebase Admin SDK initialised
- [ ] Database connection tested
- [ ] Cloud Storage connection tested
- [ ] Health endpoint returns 200
- [ ] Auth verification working

## Frontend

- [ ] `VITE_API_URL` set correctly
- [ ] Firebase client config updated
- [ ] Branding renders correctly
- [ ] Login flow works end to end
- [ ] Role-based navigation working
- [ ] Teased features showing correctly

## Seed Data

- [ ] Admin / Super User account created
- [ ] Teams seeded
- [ ] Sample documents uploaded (if needed)

## Placeholder Audit

Run through the app and verify:
- [ ] No "example.com" or placeholder emails visible
- [ ] No "Organisation Name" placeholder text visible
- [ ] No placeholder logos in production views
- [ ] Privacy policy and terms links working or marked as TODO
- [ ] Support email correct

## Go-Live

- [ ] Custom domain configured
- [ ] SSL certificate provisioned
- [ ] CORS origins updated for production domain
- [ ] Usage guides customised (if applicable)
- [ ] First admin user can log in and manage the system
