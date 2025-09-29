import React from "react";
import Layout from "./common/Layout";
import ProductImg from "../assets/images/eight.jpg";
import { Link } from "react-router-dom";

const Shop = () => {
  return (
    <Layout>
      <div className="container">
        <nav aria-label="breadcrumb" className="py-4">
          <ol class="breadcrumb">
            <li class="breadcrumb-item">
              <Link to="/">Home</Link>
            </li>
            <li class="breadcrumb-item active" aria-current="page">
              <Link to="/shop">Shop</Link>
            </li>
          </ol>
        </nav>
        <div className="row">
          <div className="col-md-3">
            <div className="card shadow border-0 mb-3">
              <div className="card-body p-4">
                <h3 className="mb-3">Categories</h3>
                <ul>
                  <li className="mb-2">
                    <input type="checkbox" />
                    <label htmlfor="" className="ps-2">
                      Kids
                    </label>
                  </li>
                  <li className="mb-2">
                    <input type="checkbox" />
                    <label htmlfor="" className="ps-2">
                      Men
                    </label>
                  </li>
                  <li className="mb-2">
                    <input type="checkbox" />
                    <label htmlfor="" className="ps-2">
                      Women
                    </label>
                  </li>
                </ul>
              </div>
            </div>
            <div className="card shadow border-0 mb-3">
              <div className="card-body p-4">
                <h3 className="mb-3">Brands</h3>
                <ul>
                  <li className="mb-2">
                    <input type="checkbox" />
                    <label htmlfor="" className="ps-2">
                      Buma
                    </label>
                  </li>
                  <li className="mb-2">
                    <input type="checkbox" />
                    <label htmlfor="" className="ps-2">
                      Piller
                    </label>
                  </li>
                  <li className="mb-2">
                    <input type="checkbox" />
                    <label htmlfor="" className="ps-2">
                      Levas
                    </label>
                  </li>
                  <li className="mb-2">
                    <input type="checkbox" />
                    <label htmlfor="" className="ps-2">
                      Flying Machine
                    </label>
                  </li>
                  <li className="mb-2">
                    <input type="checkbox" />
                    <label htmlfor="" className="ps-2">
                      424
                    </label>
                  </li>
                  <li className="mb-2">
                    <input type="checkbox" />
                    <label htmlfor="" className="ps-2">
                      Adibas
                    </label>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-md-9">
            <div className="row pd-5">
              <div className="col-md-4 col-6">
                <div className="product card border-0">
                  <div className="card-img">
                    <Link to="/product">
                      <img src={ProductImg} alt="" className="w-100"></img>
                    </Link>
                  </div>
                  <div className="card-body pt-3">
                    <Link to="/product">Red Check Shirt for Men</Link>
                    <div className="price">
                      $50
                      <span className="text-decoration-line-through">$80</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-4 col-6">
                <div className="product card border-0">
                  <div className="card-img">
                    <img src={ProductImg} alt="" className="w-100"></img>
                  </div>
                  <div className="card-body pt-3">
                    <a href="">Red Check Shirt for Men</a>
                    <div className="price">
                      $50
                      <span className="text-decoration-line-through">$80</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-4 col-6">
                <div className="product card border-0">
                  <div className="card-img">
                    <img src={ProductImg} alt="" className="w-100"></img>
                  </div>
                  <div className="card-body pt-3">
                    <a href="">Red Check Shirt for Men</a>
                    <div className="price">
                      $50
                      <span className="text-decoration-line-through">$80</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-4 col-6">
                <div className="product card border-0">
                  <div className="card-img">
                    <img src={ProductImg} alt="" className="w-100"></img>
                  </div>
                  <div className="card-body pt-3">
                    <a href="">Red Check Shirt for Men</a>
                    <div className="price">
                      $50
                      <span className="text-decoration-line-through">$80</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-4 col-6">
                <div className="product card border-0">
                  <div className="card-img">
                    <img src={ProductImg} alt="" className="w-100"></img>
                  </div>
                  <div className="card-body pt-3">
                    <a href="">Red Check Shirt for Men</a>
                    <div className="price">
                      $50
                      <span className="text-decoration-line-through">$80</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-4 col-6">
                <div className="product card border-0">
                  <div className="card-img">
                    <img src={ProductImg} alt="" className="w-100"></img>
                  </div>
                  <div className="card-body pt-3">
                    <a href="">Red Check Shirt for Men</a>
                    <div className="price">
                      $50
                      <span className="text-decoration-line-through">$80</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Shop;
