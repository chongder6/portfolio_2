# Security Specification (security_spec.md)

This document outlines the security requirements, data invariants, and access control policies for the Portfolio Website backend, protecting data against unauthorized access, integrity violations, and resource exhaustion (Denial of Wallet).

## 1. Data Invariants & Access Control Matrix

| Collection | Path | Create | Read/Get | List | Update | Delete |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **submissions** | `/submissions/{submissionId}` | Any unauthenticated user (anonymous/visitor) with strict validation. | Only Authenticated Admins | Only Authenticated Admins | Denied | Only Authenticated Admins |
| **blogs** | `/blogs/{blogId}` | Only Authenticated Admins | Anyone (Publicly accessible if `published == true`) | Anyone (Publicly accessible if `published == true`) | Only Authenticated Admins | Only Authenticated Admins |

### Additional Rules & Bootstrapped Administrators
- **Admin Authentication**: Any authenticated user logged in as the administrative email (`21mcs007@lnmiit.ac.in`) with `email_verified == true`.
- **Identity Integrity**: For admin writes, the `authorId` in the written blog document must match the administrator's authenticated UID (`request.auth.uid`).
- **Temporal Integrity**: Create and update actions must align timestamps using `request.time`. Clients cannot fake publication dates.
- **Input Boundaries**: Field sizing constraints are enforced programmatically to prevent heavy-data resource injection.

---

## 2. The "Dirty Dozen" Vulnerable Payloads (Test Specifications)

Below are 12 specific payloads or actions designed to challenge the security gates of Firestore, which MUST be rejected with `PERMISSION_DENIED`:

1. **Anonymous Read on Contact Submissions**: A non-admin user attempts to read `/submissions/some_id`.
   - *Target Result*: `PERMISSION_DENIED`. Only admin can read.
2. **Anonymous Collection Listing on Contact Submissions**: A non-admin user queries the list of all `/submissions`.
   - *Target Result*: `PERMISSION_DENIED`.
3. **Admin Role Spoof check**: A regular user attempts to write to `/admins/{userId}` or create a document with high privilege fields.
   - *Target Result*: `PERMISSION_DENIED`.
4. **Missing Required Fields inside Submissions**: A sender attempts to create a submission missing the `email` field.
   - *Target Result*: `PERMISSION_DENIED`.
5. **Oversized String Injection (Denial of Wallet)**: A message body of 2MB size is submitted.
   - *Target Result*: `PERMISSION_DENIED` via length check limits (e.g., `message.size() <= 3000`).
6. **Temporal Spoofing on Create**: A visitor sets `createdAt` to a year in the future.
   - *Target Result*: `PERMISSION_DENIED` since `createdAt == request.time` is enforced.
7. **Unauthorized Blog Insertion**: A standard unauthenticated visitor attempts to write a blog post.
   - *Target Result*: `PERMISSION_DENIED`.
8. **Malicious Admin Identity Spoofing**: An authenticated user with email `hacker@fake.com` attempts to write a blog post with `authorName` "Bootstrapped Admin".
   - *Target Result*: `PERMISSION_DENIED` (Email does not match `21mcs007@lnmiit.ac.in`).
9. **Unverified Admin Email Attack**: An attacker creates an account with email `21mcs007@lnmiit.ac.in` but has `email_verified == false` and attempts to write a blog.
   - *Target Result*: `PERMISSION_DENIED`.
10. **Bypassing Affected Keys Guard**: An admin attempts to update immutable files (e.g. `createdAt`, `slug`) on checkouts or blogs without permissions.
    - *Target Result*: `PERMISSION_DENIED`.
11. **Draft Leakage**: A standard user issues a query to list blogs, but does not match the query constraint `published == true` or tries to view an unpublished draft `published == false`.
    - *Target Result*: `PERMISSION_DENIED`.
12. **Submission Update Attempt**: A visitor attempts to modify a submitted contact form message (update /submissions/abc).
    - *Target Result*: `PERMISSION_DENIED` (submissions are immutable once created by visitors).

---

## 3. Test Runner Sandbox Setup (`firestore.rules.test.ts` outline)

Below is an outline for the automated test suite simulating standard cases:

```typescript
import { assertFails, assertSucceeds, initializeTestEnvironment } from '@firebase/rules-unit-testing';

describe('Firestore Security Rules', () => {
  let testEnv;

  before(async () => {
    testEnv = await initializeTestEnvironment({
      projectId: 'portfolio-test-project',
      firestore: { rules: '...' }
    });
  });

  it('blocks anonymous reads on submissions', async () => {
    const unauthedDb = testEnv.unauthenticatedContext().firestore();
    await assertFails(unauthedDb.collection('submissions').doc('sub1').get());
  });

  it('allows anonymous visitor to post a valid submission', async () => {
    const unauthedDb = testEnv.unauthenticatedContext().firestore();
    // Simulate valid request with exact schema sizes
    await assertSucceeds(unauthedDb.collection('submissions').doc('new_sub').set({
      name: 'John Doe',
      email: 'john@example.com',
      subject: 'Work Proposal',
      message: 'Let us build something incredible.',
      createdAt: new Date() // mock request time
    }));
  });

  it('allows verified owner admin full write capabilities on blogs', async () => {
    const adminDb = testEnv.authenticatedContext('admin_uid', {
      email: '21mcs007@lnmiit.ac.in',
      email_verified: true
    }).firestore();
    
    await assertSucceeds(adminDb.collection('blogs').doc('new_post').set({
      title: 'Writing Safe Rules',
      slug: 'writing-safe-rules',
      content: 'This is the body content of the blog post...',
      summary: 'Short overview',
      category: 'Security',
      tags: ['firebase', 'rules'],
      published: true,
      publishedAt: new Date(),
      authorId: 'admin_uid',
      authorName: 'Admin'
    }));
  });
});
```
