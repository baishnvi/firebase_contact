import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import Modal from './Modal';
import { addDoc, collection, doc, updateDoc } from 'firebase/firestore';
import { db } from "../config/firebase";
import { toast } from 'react-toastify';

const contactSchemaValidation = Yup.object().shape({
  name: Yup.string().required("Name is Required"),
  email: Yup.string().email("Invalid Email").required("Email is Required"),
});

const AddAndUpdateContact = ({ isOpen, onClose, isUpdate, contact }) => {

  const addContact = async (contactData) => {
    try {
      await addDoc(collection(db, "contacts"), contactData);
      toast.success("Contact Added Successfully");
      onClose();
    } catch (error) {
      console.log(error);
      toast.error(error);
    }
  };

  const updateContact = async (contactData, id) => {
    try {
      const contactRef = doc(db, "contacts", id);
      await updateDoc(contactRef, contactData);
      toast.success("Contact Updated Successfully");
      onClose();
    } catch (error) {
      console.log(error);
      toast.error(error);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <Formik
        initialValues={
          isUpdate
            ? { name: contact.name, email: contact.email }
            : { name: "", email: "" }
        }
        validationSchema={contactSchemaValidation}
        onSubmit={(values) => {
          isUpdate ? updateContact(values, contact.id) : addContact(values);
        }}
      >
        <Form className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <label>Name</label>
            <Field name="name" className="h-10 border px-2" />
            <div className="text-xs text-red-500">
              <ErrorMessage name="name" />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label>Email</label>
            <Field type="email" name="email" className="h-10 border px-2" />
            <div className="text-xs text-red-500">
              <ErrorMessage name="email" />
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              className="border px-3 py-1 bg-gray-200"
              onClick={onClose} // Cancel button closes modal
            >
              Cancel
            </button>

            <button
              type="submit"
              className="border px-3 py-1 bg-orange text-white"
            >
              {isUpdate ? "Update" : "Add"} Contact
            </button>
          </div>
        </Form>
      </Formik>
    </Modal>
  );
};

export default AddAndUpdateContact;
