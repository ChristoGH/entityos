#!/usr/bin/env python3
"""
EntityOS — Bootstrap New Deployment

Interactive script that guides you through configuring a new EntityOS instance.
Run this after cloning the template for a new client.

Usage:
    python scripts/bootstrap_client.py
"""

import json
import os
from pathlib import Path

ROOT = Path(__file__).parent.parent
CONFIG_DIR = ROOT / "config" / "default"


def prompt(label: str, default: str = "") -> str:
    suffix = f" [{default}]" if default else ""
    value = input(f"  {label}{suffix}: ").strip()
    return value or default


def main():
    print()
    print("=" * 60)
    print("  EntityOS — New Deployment Setup")
    print("=" * 60)
    print()

    # Branding
    print("── Branding ──")
    product_name = prompt("Product name", "EntityOS")
    short_name = prompt("Short name", product_name)
    tagline = prompt("Tagline", "The operating system for your organisation")
    primary_color = prompt("Primary colour (hex)", "#1B2A4A")
    secondary_color = prompt("Secondary colour (hex)", "#E8913A")
    accent_color = prompt("Accent colour (hex)", "#2D9CDB")
    print()

    # Contacts
    print("── Contact Details ──")
    support_email = prompt("Support email")
    admin_email = prompt("Admin email")
    phone = prompt("Phone")
    website = prompt("Website URL")
    address = prompt("Address")
    legal_name = prompt("Legal entity name")
    print()

    # Organisation type
    print("── Organisation Type ──")
    print("  Options: club, church, school, association, federation, community")
    org_type = prompt("Type", "club")
    print()

    # Write branding.json
    branding_path = CONFIG_DIR / "branding.json"
    with open(branding_path) as f:
        branding = json.load(f)

    branding["productName"] = product_name
    branding["shortName"] = short_name
    branding["primaryTagline"] = tagline
    branding["primaryColor"] = primary_color
    branding["secondaryColor"] = secondary_color
    branding["accentColor"] = accent_color
    branding["supportEmail"] = support_email or branding["supportEmail"]
    branding["contactPhone"] = phone or branding["contactPhone"]
    branding["websiteUrl"] = website or branding["websiteUrl"]
    branding["legalEntityName"] = legal_name or branding["legalEntityName"]

    with open(branding_path, "w") as f:
        json.dump(branding, f, indent=2)
    print(f"  ✓ Updated {branding_path.relative_to(ROOT)}")

    # Write contact.json
    contact_path = CONFIG_DIR / "contact.json"
    with open(contact_path) as f:
        contact = json.load(f)

    contact["supportEmail"] = support_email or contact["supportEmail"]
    contact["adminEmail"] = admin_email or contact["adminEmail"]
    contact["phone"] = phone or contact["phone"]
    contact["website"] = website or contact["website"]
    if address:
        contact["address"]["line1"] = address

    with open(contact_path, "w") as f:
        json.dump(contact, f, indent=2)
    print(f"  ✓ Updated {contact_path.relative_to(ROOT)}")

    # Update roles if org type has aliases
    roles_path = CONFIG_DIR / "roles.json"
    with open(roles_path) as f:
        roles = json.load(f)

    if org_type in roles.get("roleAliases", {}):
        aliases = roles["roleAliases"][org_type]
        for role_key, label in aliases.items():
            if role_key in roles["roles"]:
                roles["roles"][role_key]["label"] = label
        with open(roles_path, "w") as f:
            json.dump(roles, f, indent=2)
        print(f"  ✓ Applied {org_type} role labels to {roles_path.relative_to(ROOT)}")

    print()
    print("── Done ──")
    print()
    print("Next steps:")
    print("  1. Add your logo to assets/placeholders/logo.svg")
    print("  2. Fill in docs/onboarding/current-prd.md")
    print("  3. Review config/default/features.json to enable/disable modules")
    print("  4. Run: python scripts/create_deployment_config.py")
    print("  5. Start building: cd apps/web && npm install && npm run dev")
    print()


if __name__ == "__main__":
    main()
