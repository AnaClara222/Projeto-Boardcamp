import customerRepository from "../repositories/customerRepository.js";

async function getAllCustomers() {
  const customers = await customerRepository.findAll();
  return customers;
}

async function getCustomerById(id) {
  const customer = await customerRepository.findById(id);
  return customer;
}

async function addCustomer(name, phone, cpf) {
  const existingCustomer = await customerRepository.findByCpf(cpf);
  if (existingCustomer) {
    throw { type: "conflict", message: "CPF already registered" };
  }
  await customerRepository.create(name, phone, cpf);
}

const customerService = {
  getAllCustomers,
  getCustomerById,
  addCustomer
};

export default customerService;