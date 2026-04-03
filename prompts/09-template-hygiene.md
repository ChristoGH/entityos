Review this repository as a reusable private template repo.

Check for:
- Hardcoded organisation names, emails, phone numbers, addresses
- Hardcoded logos or image file references that should be placeholders
- Client-specific assumptions in business logic
- Weak separation between branding config and application logic
- Documents or examples that should be placeholders instead of fixed values
- Environment values committed that should be in .env.example only
- Demo/dev credentials that should not ship to production

For each issue:
- Explain why it harms template reusability
- Propose a fix
- Implement the fix where safe

Then generate /PLACEHOLDER_AUDIT.md listing every remaining placeholder
with its location and what needs to be filled in before deployment.
