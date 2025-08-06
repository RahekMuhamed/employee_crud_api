const express = require("express");
const router = express.Router();
const Employee = require("../models/employee.model");
const {
  raiseRecord404FoundError,
  validateObjectId,
  errorHandler,
} = require("../middlewares/index");
const { generateCrudMethods } = require("../services/employee.service");
const employeeCrud = generateCrudMethods(Employee);
//get all employees
const getAll= (req, res,next) => {
  employeeCrud.getAll()
    .then((data) => {
      res.send(data);
    })
    .catch((err) => {
    //     console.log(err);
    //   res.status(500).json({ error: "Failed to fetch employees" });
     next(err);
    });
};

//get employee by id
const getById= (req, res,next) => {
  employeeCrud.getById(req.params.id)
    .then((data) => {
      if (!data) {
        // return res.status(404).json({ error: "Employee not found" });
        raiseRecord404FoundError(req, res);
      } else {
        res.send(data);
      }
    })
    .catch((err) => {
    //   console.log(err);
    //   res.status(500).json({ error: "Failed to fetch employees" });
     next(err);
    });
};
//create employee
const create=  (req, res,next) => {
  employeeCrud.create(req.body)
    .then((data) => {
      res.status(201).json(data);
    })
    .catch((err) => {
    //   res.status(500).json({ error: "Failed to fetch employees" });
     next(err);
    });
};
//update employee
const update=(req, res) => {
    employeeCrud.update(req.params.id, req.body)
    .then((data) => {
      if (!data) {
        // return res.status(404).json({ error: "Employee not found" });
        raiseRecord404FoundError(req, res);
      } else {
        res.send(data);
      }
    }).catch((err) => {
      // console.log(err);
      // res.status(500).json({ error: "Failed to update employee" });
      next(err);
    });
};
//delete employee
const deleteEmployee= (req, res) => {
  employeeCrud.delete(req.params.id)
     .then((data) => {
      if (!data) {
        // return res.status(404).json({ error: "Employee not found" });
        raiseRecord404FoundError(req, res);
      } else {
        res.send(data);
      }
    }).catch((err) => {
      // console.log(err);
      // res.status(500).json({ error: "Failed to update employee" });
      next(err);
    });
};
module.exports = {
  getAll,
  getById,
  create,
  update,
  deleteEmployee,
};
