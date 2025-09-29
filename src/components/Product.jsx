import React, { useState } from "react";
import Layout from "./common/Layout";
import { Rating } from "react-simple-star-rating";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Thumbs, FreeMode, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";

import ProductImgOne from "../assets/images/Mens/five.jpg";
import ProductImgTwo from "../assets/images/Mens/six.jpg";
import ProductImgThree from "../assets/images/Mens/seven.jpg";

const Product = () => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [rating, setRating] = useState(4.5);

  const handleRating = (rate) => {
    setRating(rate);
  };

  return (
    <Layout>
      <div className="container product-detail">
        <div className="row">
          <div className="col-md-12">
            <nav aria-label="breadcrumb" className="py-4">
              <ol class="breadcrumb">
                <li class="breadcrumb-item">
                  <Link to="/">Home</Link>
                </li>
                <li class="breadcrumb-item active" aria-current="page">
                  <Link to="/shop">Shop</Link>
                </li>
                <li class="breadcrumb-item active" aria-current="page">
                  <Link to="/shp">Dummy Product Title</Link>
                </li>
              </ol>
            </nav>
          </div>
        </div>
        <div className="row mb-5">
          <div className="col-md-5">
            <div className="row">
              <div className="col-2">
                <Swiper
                  onSwiper={(swiper) => setThumbsSwiper(swiper)}
                  loop={true}
                  direction="vertical"
                  spaceBetween={10}
                  slidesPerView={6}
                  freeMode={true}
                  watchSlidesProgress={true}
                  modules={[FreeMode, Navigation, Thumbs]}
                  className="mySwiper mt-2"
                >
                  <SwiperSlide>
                    <img src={ProductImgOne} alt="" className="w-100" />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src={ProductImgTwo} alt="" className="w-100" />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src={ProductImgThree} alt="" className="w-100" />
                  </SwiperSlide>
                </Swiper>
              </div>
              <div className="col-10">
                <Swiper
                  loop={true}
                  spaceBetween={0}
                  navigation={true}
                  thumbs={{
                    swiper:
                      thumbsSwiper && !thumbsSwiper.destroyed
                        ? thumbsSwiper
                        : null,
                  }}
                  modules={[FreeMode, Navigation, Thumbs]}
                  className="mySwiper2"
                >
                  <SwiperSlide>
                    <img src={ProductImgOne} alt="" className="w-100" />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src={ProductImgTwo} alt="" className="w-100" />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src={ProductImgThree} alt="" className="w-100" />
                  </SwiperSlide>
                </Swiper>
              </div>
            </div>
          </div>
          <div className="col-md-7">
            <h2>Dummy Product Title</h2>
            <div className="d-flex">
              <Rating
                onClick={handleRating}
                initialValue={rating}
                size={30}
                readonly
                allowFraction // if you want decimals like 4.5
              />
              <span className="pt-1 ps-2">10Reviews</span>
            </div>
            <p>Your rating: {rating}</p>
            <div className="price h3 py-3">
              $20 <span className="text-decoration-line-through"> $18</span>
            </div>
            <div>
              100% Original Products <br />
              Pay On Delivery might be available
              <br /> Easy 15 days returns and exchange
            </div>
            <div className="pt-3">
              <strong>Select Size</strong>
              <div className="sizes pt-2">
                <button className="btn btn-size">S</button>
                <button className="btn btn-size ms-1">M</button>
                <button className="btn btn-size ms-1">L</button>
                <button className="btn btn-size ms-1">XL</button>
                <button className="btn btn-size ms-1">XXL</button>
              </div>
              <div className="add-to-cart">
                <button className="btn btn-primary text-uppercase mt-4">
                  Add to Cart
                </button>
              </div>
              <hr />
              <div>
                <strong>SKU: </strong>
                DDXX8834
              </div>
            </div>
          </div>
        </div>
        <div className="row pb-5">
          <div className="col-md-12">
            <Tabs
              defaultActiveKey="profile"
              id="uncontrolled-tab-example"
              className="mb-3"
            >
              <Tab eventKey="home" title="Description">
                Tab content for Description
              </Tab>
              <Tab eventKey="profile" title="Reviews (10)">
                Reviews Area
              </Tab>
            </Tabs>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Product;
