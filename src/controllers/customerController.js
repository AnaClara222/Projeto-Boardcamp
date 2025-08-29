import customerService from "../services/customerService.js";

async function getCustomers(req, res) {
  try {
    const customers = await customerService.getAllCustomers();
    res.status(200).send(customers);
  } catch (error) {
    res.status(500).send("Internal Server Error");
  }
}

async function getCustomerById(req, res) {
  const { id } = req.params;
  try {
    const customer = await customerService.getCustomerById(id);
    if (!customer) {
      res.sendStatus(404);
    }
    res.status(200).send(customer);
  } catch (error) {
    res.status(500).send("Internal Server Error");
  }
}

async function postCustomer(req, res) {
  const { name, phone, cpf } = req.body;
  try {
    await customerService.addCustomer(name, phone, cpf);
    res.sendStatus(201);
  } catch (error) {
    if (error.type === "conflict") {
      return res.sendStatus(409)
    }
    res.status(500).send("Internal Server Error");
  }
}

const customerController = {
  getCustomers,
  getCustomerById,
  postCustomer
};

export default customerController;
