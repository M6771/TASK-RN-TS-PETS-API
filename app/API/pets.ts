import api from "./index";

//function to get all pets
export const getAllPets = async () => {
  const response = await api.get("/pets");
  return response.data;
};

//function to get a pet by id
export const getPetById = async (id: string) => {
  const response = await api.get(`/pets/${id}`);
  return response.data;
};

