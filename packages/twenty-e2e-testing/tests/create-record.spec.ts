import { expect, test } from '../lib/fixtures/screenshot';
import { postBackendGraphQL } from '../lib/requests/post-backend-graphql';

type FindOnePersonData = {
  person: {
    name: { firstName: string; lastName: string };
    emails: { primaryEmail: string };
  };
};

const query = `query FindOnePerson($objectRecordId: UUID!) {
  person(
    filter: {or: [{deletedAt: {is: NULL}}, {deletedAt: {is: NOT_NULL}}], id: {eq: $objectRecordId}}
  ) {
    emails {
      primaryEmail
      additionalEmails
      __typename
    }
    id
    jobTitle
    linkedinLink {
      primaryLinkUrl
      primaryLinkLabel
      secondaryLinks {
        label
        url
      }
      __typename
    }
    name {
      firstName
      lastName
      __typename
    }
    phones {
      primaryPhoneNumber
      primaryPhoneCountryCode
      primaryPhoneCallingCode
      additionalPhones {
        number
        callingCode
        countryCode
      }
      __typename
    }
    position
    updatedAt
  }
}`;

test('Create record', { tag: '@records' }, async ({ page }) => {
  await page.goto('/objects/people');
  await page.getByRole('button', { name: 'Create Person' }).click();

  const randomEmail = `testuser_${Math.random().toString(36).substring(2, 10)}@example.com`;

  const firstNameInput = page.locator('[contenteditable]').filter({
    has: page.locator('p[data-placeholder="F‌‌irst name"]'),
  });
  await expect(firstNameInput).toBeVisible();
  await firstNameInput.click();
  await expect(firstNameInput).toBeFocused();
  await page.keyboard.type('John');

  const lastNameInput = page.locator('[contenteditable]').filter({
    has: page.locator('p[data-placeholder="L‌‌ast name"]'),
  });
  await lastNameInput.click();
  await expect(lastNameInput).toBeFocused();
  await page.keyboard.type('Doe');

  const emailInput = page.locator('[contenteditable]').filter({
    has: page.locator('p[data-placeholder="Primary Email"]'),
  });
  await emailInput.click();
  await expect(emailInput).toBeFocused();
  await page.keyboard.type(randomEmail);

  await page.getByTestId('record-creation-form-create-button').click();

  const recordFieldList = page.getByTestId('record-fields-widget');
  await expect(recordFieldList).toBeVisible({ timeout: 15_000 });
  await expect(recordFieldList.getByText(randomEmail)).toBeVisible({
    timeout: 15_000,
  });

  await page.getByRole('button', { name: 'Expand record' }).click();
  await page.waitForURL(/\/object\/person\//);
  const newPersonId = page.url().match(/\/object\/person\/([a-f0-9-]+)/)?.[1];

  const findOnePersonResponse = await postBackendGraphQL<FindOnePersonData>({
    page,
    data: {
      operationName: 'FindOnePerson',
      query,
      variables: {
        objectRecordId: newPersonId,
      },
    },
  });

  expect(findOnePersonResponse.status).toBe(200);
  expect(findOnePersonResponse.body.errors).toBeUndefined();
  expect(findOnePersonResponse.body.data?.person).toMatchObject({
    name: { firstName: 'John', lastName: 'Doe' },
    emails: { primaryEmail: randomEmail },
  });
});
