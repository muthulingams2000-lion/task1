import { APIRequestContext, APIResponse } from '@playwright/test';
import { RequestHelper } from './requestHelper';
import { Endpoints } from './endpoints';

export interface Pet {
  id?: number;
  name: string;
  status?: 'available' | 'pending' | 'sold';
  category?: { id: number; name: string };
  photoUrls?: string[];
  tags?: { id: number; name: string }[];
}

/**
 * Business-level API for the Swagger Petstore.
 * Spec files call methods here (e.g. `petStoreAPI.getPet(10)`,
 * `petStoreAPI.createPet(pet)`, `petStoreAPI.deletePet(id)`) — they never
 * build request bodies, URLs, or headers themselves. This mirrors the
 * Page Object Model used on the UI side: one class per resource, raw
 * HTTP details hidden behind readable, reusable methods.
 */
export class PetStoreAPI {
  private readonly helper: RequestHelper;

  constructor(request: APIRequestContext) {
    this.helper = new RequestHelper(request);
  }

  async createPet(pet: Pet): Promise<APIResponse> {
    return this.helper.post(Endpoints.pet.create, pet);
  }

  async getPet(petId: number): Promise<APIResponse> {
    return this.helper.get(Endpoints.pet.byId(petId));
  }

  async updatePet(pet: Pet): Promise<APIResponse> {
    return this.helper.put(Endpoints.pet.update, pet);
  }

  async deletePet(petId: number): Promise<APIResponse> {
    return this.helper.delete(Endpoints.pet.byId(petId));
  }

  async findPetsByStatus(status: 'available' | 'pending' | 'sold'): Promise<APIResponse> {
    return this.helper.get(Endpoints.pet.byStatus, { status });
  }

  async getStoreInventory(): Promise<APIResponse> {
    return this.helper.get(Endpoints.store.inventory);
  }
}
