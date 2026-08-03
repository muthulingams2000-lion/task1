import { test, expect } from "@playwright/test";
import { PetStoreAPI } from "../../api/PetStoreAPI";
import { ENV } from "../../config/env";
test("PetStore CRUD", async ({ request }) => {
  const api = new PetStoreAPI(
    request,

    ENV.petStoreUrl,
  );

  const petId = Date.now();

  const petPayload = {
    id: petId,

    name: `Pet_${petId}`,

    status: "available",
  };

  const createResponse = await api.createPet(petPayload);

  expect(createResponse.status()).toBe(200);

  const getResponse = await api.getPet(petId);

  expect(getResponse.status()).toBe(200);

  petPayload.name = `Updated_${petId}`;

  const updateResponse = await api.updatePet(petPayload);

  expect(updateResponse.status()).toBe(200);

  const deleteResponse = await api.deletePet(petId);

  expect(deleteResponse.status()).toBe(200);
});
