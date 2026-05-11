import React, { useEffect, useState } from "react";
import { Button, Form, Modal, Pagination, Table } from "react-bootstrap";
import { AiFillDelete, AiFillEye } from "react-icons/ai";
import { BiSolidEdit } from "react-icons/bi";
import { BsSearch } from "react-icons/bs";
import axios from "axios";
export default function TripSubPackage() {
  const [show, setShow] = useState();
  const [show1, setShow1] = useState();
  const [show2, setShow2] = useState();

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleClose1 = () => setShow1(false);
  const handleShow1 = () => setShow1(true);

  const handleClose2 = () => setShow2(false);
  const handleShow2 = () => setShow2(true);

  const [packagename, setPackagename] = useState("");
  const [subpackagename, setsubPackagename] = useState("");
  const [packagesCount, setPackagesCount] = useState(0);
  const [tripPkg, settripPkg] = useState("");
  const addSubPackageType = async () => {
    try {
      let config = {
        url: "/createSubPackage",
        method: "post",
        baseURL: "https://saisathish.info/api/v1",
        headers: { "content-type": "application/json" },
        data: {
          tripPkg: packagename,
          tripsubPkg: subpackagename,
        },
      };
      let res = await axios(config);
      if (res.status === 201 || res.status === 200) {
        handleClose();
        getSubPackages();
        alert("Sub Packages add successfully");
        setPackagename("");
        setsubPackagename("");
      }
    } catch (error) {
      console.log(error);
      if (error.res) {
        alert(`${error.res.data.error}`);
      }
    }
  };

  const [edit, setedit] = useState("");
  const editSubPackages = async () => {
    try {
      let config = {
        url: "/updateSubPackage/" + edit._id,
        method: "put",
        baseURL: "https://saisathish.info/api/v1",
        headers: { "content-type": "application/json" },
        data: {
          tripPkg: packagename,
          tripsubPkg: subpackagename,
        },
      };
      let res = await axios(config);
      if (res.status === 200) {
        handleClose1();
        getSubPackages();
        setPackagename("");
        setsubPackagename("");
        alert(`${res.data.success}`);
      }
    } catch (error) {
      console.log(error);
      if (error.response) {
        alert(`${error.response.data.error}`);
      }
    }
  };

  const removePackage = async () => {
    try {
      const res = await axios.delete(
        "https://saisathish.info/api/v1/deleteSubPackage/" + edit?._id
      );
      if (res.status === 200) {
        getSubPackages();
        setPackagename("");
        setsubPackagename("");
        alert(res.data.success);
        handleClose2();
      }
    } catch (error) {
      console.log(error);
      if (error.response) {
        alert(`${error.response.data.error}`);
      }
    }
  };

  const [data, setData] = useState([]);

  const getPackage = async () => {
    try {
      await axios
        .get("https://saisathish.info/api/v1/getalltrippackage")
        .then((res) => {
          if (res.status == 200) {
            setData(res.data.success);
          }
        });
    } catch (error) {
      console.log(error);
    }
  };

  const [subPkgList, setsubPkgList] = useState([]);
  const getSubPackages = async () => {
    try {
      await axios
        .get("https://saisathish.info/api/v1/getSubPackage")
        .then((res) => {
          if (res.status == 200) {
            setsubPkgList(res.data.getAllsubPkg);
          }
        });
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getPackage();
    getSubPackages();
  }, []);

  // Pagination
  const [pageNumber, setPageNumber] = useState(0);
  const productPerPage = 5;
  const visitedPage = pageNumber * productPerPage;
  const displayPage = subPkgList.slice(
    visitedPage,
    visitedPage + productPerPage
  );
  const pageCount = Math.ceil(subPkgList.length / productPerPage);

  return (
    <>
      <div className="customerhead p-2">
        <div className="d-flex justify-content-between align-items-center">
          <h2 className="header-c ">Sub Package Type List</h2>
          <button className="btn-primary btn" onClick={handleShow}>
            Add Sub PackageType
          </button>
        </div>

        <div className="mb-3">
          <Table
            responsive
            bordered
            style={{ width: "-webkit-fill-available" }}
          >
            <thead>
              <tr>
                <th>S.No</th>
                <th>Package Type</th>
                <th>Sub Package Type</th>

                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {displayPage?.map((item, index) => {
                return (
                  <tr key={item?._id}>
                    <td>{index + 1}</td>
                    <td>{item?.tripPkg}</td>
                    <td>{item?.tripsubPkg}</td>

                    <td>
                      {" "}
                      <div
                        style={{
                          display: "flex",
                          gap: "20px",
                          justifyContent: "center",
                        }}
                      >
                        <div>
                          <BiSolidEdit
                            onClick={() => {
                              setedit(item);
                              handleShow1();
                            }}
                            className="text-success"
                            style={{
                              cursor: "pointer",
                              fontSize: "20px",
                            }}
                          />{" "}
                        </div>
                        <div>
                          <AiFillDelete
                            onClick={() => {
                              setedit(item);
                              handleShow2();
                            }}
                            className="text-danger"
                            style={{ cursor: "pointer", fontSize: "20px" }}
                          />{" "}
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
        </div>

        <Pagination style={{ float: "right" }}>
          <Pagination.First onClick={() => setPageNumber(0)} />
          <Pagination.Prev
            onClick={() => setPageNumber((prev) => Math.max(prev - 1, 0))}
          />
          {Array.from({ length: pageCount }, (_, index) => (
            <Pagination.Item
              key={index}
              active={index === pageNumber}
              onClick={() => setPageNumber(index)}
            >
              {index + 1}
            </Pagination.Item>
          ))}
          <Pagination.Next
            onClick={() =>
              setPageNumber((prev) => Math.min(prev + 1, pageCount - 1))
            }
          />
          <Pagination.Last onClick={() => setPageNumber(pageCount - 1)} />
        </Pagination>
        {/* Add Package modal */}
        <Modal
          show={show}
          onHide={handleClose}
          backdrop="static"
          keyboard={false}
        >
          <Modal.Header closeButton>
            <Modal.Title className="text-success">
              Add Sub Package Type
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className="do-sear mt-2">
              <label>Package Type</label>

              <Form.Select
                aria-label="Default select example"
                style={{ height: "35px" }}
                value={packagename}
                onChange={(e) => setPackagename(e.target.value)}
                className="vi_0"
              >
                <option value="">Select Package type</option>
                {data?.map((ele) => {
                  return <option value={ele?.tripname}>{ele?.tripname}</option>;
                })}
              </Form.Select>
            </div>
            <div className="do-sear mt-2">
              <label>Sub Package Type</label>
              <input
                type="text"
                placeholder="Sub Package Type"
                value={subpackagename}
                className="vi_0"
                onChange={(e) => {
                  setsubPackagename(e.target.value);
                }}
              />
            </div>
          </Modal.Body>
          <Modal.Footer>
            <div className="d-flex">
              <Button
                className="mx-2"
                variant="primary"
                onClick={addSubPackageType}
              >
                Add
              </Button>
            </div>
          </Modal.Footer>
        </Modal>

        {/* Edit Package modal */}
        <Modal
          show={show1}
          onHide={handleClose1}
          backdrop="static"
          keyboard={false}
        >
          <Modal.Header closeButton>
            <Modal.Title className="text-success">
              Edit Sub Package Type
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className="do-sear mt-2">
              <label>
                Package Type : {packagename ? packagename : edit.tripPkg}
              </label>

              <Form.Select
                aria-label="Default select example"
                style={{ height: "35px" }}
                value={packagename}
                onChange={(e) => setPackagename(e.target.value)}
                className="vi_0"
              >
                <option value="">Select Package type</option>
                {data?.map((ele) => {
                  return <option value={ele?.tripname}>{ele?.tripname}</option>;
                })}
              </Form.Select>
            </div>
            <div className="do-sear mt-2">
              <label>Sub Package Type</label>
              <input
                type="text"
                placeholder={edit?.tripsubPkg}
                value={subpackagename}
                className="vi_0"
                onChange={(e) => {
                  setsubPackagename(e.target.value);
                }}
              />
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="primary" onClick={editSubPackages}>
              Update
            </Button>
          </Modal.Footer>
        </Modal>

        {/* delete Package modal */}
        <Modal
          show={show2}
          onHide={handleClose2}
          backdrop="static"
          keyboard={false}
        >
          <Modal.Header closeButton>
            <Modal.Title className="text-success">
              Delete Sub Package Type
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div>
              Are you sure? You want to <b style={{ color: "red" }}>delete</b>{" "}
              the sub package?
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose2}>
              Cancel
            </Button>
            <Button variant="danger" onClick={removePackage}>
              Delete
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </>
  );
}
