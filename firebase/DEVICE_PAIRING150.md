# v0.150 candidate (not deployed)
- Family Link remains enabled. A parent explicitly creates a child device anonymous identity, displays a 128-bit secret as QR/code, and approves the request from the verified Google parent account. Requests expire after ten minutes. The child confirms approval, compares family records, and opts into automatic sync independently.
- The existing family-wide snapshot contains both child profiles. Profile assignment is the default on restore, not an independent server ACL; only the parent can grant/revoke memberships. Revocation blocks server reads/writes without deleting local records. The new renderer requires the verified parent UID privately; never deploy the generic emulator rule file or commit the actual UID.
- First Firebase upload now requires selecting the downloaded, verified portable backup matching the exact current local records. No real learning records, PINs, recovery codes, production provider or rules changed.
- QR library qrcode-generator 1.4.4 (MIT, Kazuhiko Arase), local asset. QR camera support is optional; manual code works without camera access. Physical Family Link devices still need testing.
- Production prerequisites (separate approval): enable Firebase anonymous sign-in, render and verify pinned rules, confirm synthetic tests before application deployment; do not migrate any real records without explicit permission.


## v0.151 QR recognition
- Larger high-contrast QR, native detector + local jsQR 1.4.0 (Apache-2.0, included license), QR photo import and clear scan/cancel status. No QR image upload or auto approval.

## v0.155: two existing tablets and a new family server

1. On each tablet, parent settings → family device → download this tablet's entire learning backup (or backup/restore → entire family backup). Keep the original files separately; do not reset or uninstall. Transfer both files privately to the parent's phone, not to a chat or public link.
2. On the parent's Google-signed-in phone, use **두 아이의 기록을 처음 합치기**, assign the first tablet backup to first child and the second tablet backup to second child. Preview the selected profile summaries and phone summaries; both portable input proofs must verify.
3. Explicitly confirm the initial server save. Only a verified empty server with no remembered baseline or auto connection is eligible. Existing server data, parent phone profiles and PIN, and both original tablet backup files are never replaced. Each selected whole child profile includes its own drafts/practice entries. Upload uses existing immutable CAS and exact readback.
4. Pair each tablet through QR and parent approval; on the tablet confirm approval and compare records. If the assigned child's complete manifest matches, the UI recommends the existing explicit server restore, which first retains both conflict copies. Opt-in auto sync only after exact equality. Same-child differences remain a parent decision.
5. The status card distinguishes login/approval, record verification history, auto status and this device's last verified time. The parent can check the number of approved devices by child and the family server's last publication; remote individual last-sync times are not inferred from approval timestamps.
6. Actual account, family data, Firebase rules deployment and physical Android are not part of synthetic testing.
