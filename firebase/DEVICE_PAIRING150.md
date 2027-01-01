# v0.150 candidate (not deployed)
- Family Link remains enabled. A parent explicitly creates a child device anonymous identity, displays a 128-bit secret as QR/code, and approves the request from the verified Google parent account. Requests expire after ten minutes. The child confirms approval, compares family records, and opts into automatic sync independently.
- The existing family-wide snapshot contains both child profiles. Profile assignment is the default on restore, not an independent server ACL; only the parent can grant/revoke memberships. Revocation blocks server reads/writes without deleting local records. The new renderer requires the verified parent UID privately; never deploy the generic emulator rule file or commit the actual UID.
- First Firebase upload now requires selecting the downloaded, verified portable backup matching the exact current local records. No real learning records, PINs, recovery codes, production provider or rules changed.
- QR library qrcode-generator 1.4.4 (MIT, Kazuhiko Arase), local asset. QR camera support is optional; manual code works without camera access. Physical Family Link devices still need testing.
- Production prerequisites (separate approval): enable Firebase anonymous sign-in, render and verify pinned rules, confirm synthetic tests before application deployment; do not migrate any real records without explicit permission.


## v0.151 QR recognition
- Larger high-contrast QR, native detector + local jsQR 1.4.0 (Apache-2.0, included license), QR photo import and clear scan/cancel status. No QR image upload or auto approval.
