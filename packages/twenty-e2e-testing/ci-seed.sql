INSERT INTO core."signingKey" (id, "publicKey", "privateKey", "isCurrent") VALUES (
  '6f1c2a54-3b0e-4c53-9d0a-0a1f1f6a8b11',
  E'-----BEGIN PUBLIC KEY-----\nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAE52C58BUviBUKJfpDkm7bCDas+zrw\nk4VyxhUxusTuTgCZTyZBZ1B9bzhc6Q7lMwdSt8NHV5knwYkxB+E7nZ6QPw==\n-----END PUBLIC KEY-----',
  'enc:v2:531da30a:UrSqutTb0PSLx9+XDKeH/yVdCgyAhG56ZlfFzHIaJi5+nYVMNPxmOONLQ5U4IO84d18TY7yzBm4kzBUuRlAZ9jm8XLz8vePu6vfIfimuQleKBiCUdYp+r9nbTgd5aff0LPsPkK5tSYaqgpopIcvZoYwSdNDSz7pGrrfewmFT40VMR3tuSv+Vg7LHE8NRnKhnobaZr5hKZlUN211yvx3aCvvrWw77CscAmlZgBF5aI4VunhZs+tMAcP2792k/3Qxk/cug8BsDa8PwDUSGue1ZtWiqX+tJP0MRImyluJxDn9qLZGC9e4JBVkj+TAqywn4CJNsMUiO+gr4k23Kq4ZCbzr77ptJAzhJbFawQ2FY=',
  true
);

INSERT INTO core."user" (id, email, "firstName", "lastName", "isEmailVerified", "passwordHash") VALUES (
  '11111111-1111-4111-8111-111111111111', 'tim@apple.dev', 'Tim', 'Apple', true,
  '$2a$10$hBLEXJOIf.vKyDyHHji/Z.hAQYmb/7lMuCIidSaR.VvKVcwpqknpG'
);

INSERT INTO core."userWorkspace" (id, "userId", "workspaceId") VALUES (
  '22222222-2222-4222-8222-222222222222',
  '11111111-1111-4111-8111-111111111111',
  '26a06a83-ad30-4547-9126-7f6339d43e03'
);

INSERT INTO workspace_2abogkkt2zd45pa9aun09djpf."workspaceMember" (id, "userId", "userEmail", "nameFirstName", "nameLastName") VALUES (
  '33333333-3333-4333-8333-333333333333',
  '11111111-1111-4111-8111-111111111111', 'tim@apple.dev', 'Tim', 'Apple'
);

INSERT INTO core."roleTarget" ("workspaceId", "roleId", "userWorkspaceId", "universalIdentifier", "applicationId")
SELECT '26a06a83-ad30-4547-9126-7f6339d43e03', id, '22222222-2222-4222-8222-222222222222',
  '44444444-4444-4444-8444-444444444444', "applicationId"
FROM core.role
WHERE label = 'Admin' AND "workspaceId" = '26a06a83-ad30-4547-9126-7f6339d43e03';

INSERT INTO core."featureFlag" (key, "workspaceId", value) VALUES (
  'IS_RECORD_CREATION_FORM_ENABLED', '26a06a83-ad30-4547-9126-7f6339d43e03', true
);
