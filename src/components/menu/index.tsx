import "./index.scss";
import Image from "next/image";

export default function Menu() {
  return (
    <>
      {/* Menu Section */}

      <section id="menu" className="catering-menu-wrapper py-20">
        <article className="pink-area mb-20">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-center text-red-900 uppercase">
              MENU
            </h2>
            <div className="w-16 h-1 bg-red-900 mx-auto mb-12 mt-2"></div>
            <div className="flex flex-wrap items-center justify-center relative">
              <div className="text-area-width">
                <div className="cat-left-img bg-red flex text-white">
                  <Image
                    width={200}
                    height={100}
                    src="/shared/NORTH INDIAN 2.png"
                    alt="indian food caterers"
                  />
                  <div className="catering-menu_decs">
                    <h2 className="catering-menu_heading text-[28px] font-bold mb-2">
                      NORTH INDIAN
                    </h2>
                    <ul className="mb-5 menu-list">
                      <li className="mb-2">Represents the rich culinary traditions of Northern India.</li>
                      <li className="mb-2">Known for iconic tandoori and korma dishes.</li>
                       <li className="mb-2">Bold, creamy, and spiced gravies with widespread use of dairy (cream, ghee, paneer).</li>
                        <li className="mb-2">A signature of culinary excellence with every dish prepared by expert chefs.</li>
                         <li><span className="font-semibold">Best dishes:</span> Butter Chicken, Paneer Tikka, Dal Makhani, Naan, Tandoori Roti.</li>
                </ul>
                    <a
                      href="/shared/NORTH+INDIAN.pdf"
                      target="_blank"
                      className="catering-menu_start-button bg-white rounded py-2 px-3 text-red-900"
                      rel="noopener noreferrer"
                      aria-label="North View menu, opens in a new tab"
                    >
                      View menu
                    </a>
                  </div>
                </div>
              </div>
              <div className="image-area-width">
                <div className="cat-right-onlyimg">
                  <Image
                    width={400}
                    height={370}
                    src="/shared/NORTH INDIAN.png"
                    alt="NORTH INDIAN"
                  />
                </div>
              </div>
            </div>
          </div>
        </article>

        <article className="green-area mb-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-wrap items-center justify-center relative">
              <div className="image-area-width">
                <div className="cat-left-onlyimg">
                  <Image
                    width={400}
                    height={370}
                    src="/shared/SOUTH INDIAN.png"
                    alt="SOUTH INDIAN"
                  />
                </div>
              </div>
              <div className="text-area-width">
                <div className="cat-right-img bg-red flex text-white">
                  <div className="catering-menu_decs">
                    <h2 className="catering-menu_heading text-[28px] font-bold mb-2">
                      SOUTH INDIAN
                    </h2>
                      <ul className="mb-5 menu-list">
                      <li className="mb-2">Originates from the southern states of Andhra Pradesh, Karnataka, Kerala, Tamil Nadu, and Telangana. </li>
                      <li className="mb-2">Utilizes spices, tamarind, rice and coconut in several forms. Known for its fermented dishes, Dosa, Idli, Vada, Uttapam. </li>
                       <li>Normally accompanied by Sambar, coconut and Tomato Chutney  and spicy powders. Balanced, tangy, spicy and savoury flavours.</li>
                </ul>
                    <a
                      href="/shared/SOUTH+INDIAN.pdf"
                      target="_blank"
                      className="catering-menu_start-button bg-white rounded py-2 px-3 text-red-900"
                      rel="noopener noreferrer"
                      aria-label="South View menu, opens in a new tab"
                    >
                      View menu
                    </a>
                  </div>
                  <Image
                    width={200}
                    height={100}
                    src="/shared/SOUTH INDIAN 2.png"
                    alt="lunch catering"
                  />
                </div>
              </div>
            </div>
          </div>
        </article>

        <article className="pink-area mb-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-wrap items-center justify-center relative">
              <div className="text-area-width">
                <div className="cat-left-img bg-red flex text-white">
                  <Image
                    width={200}
                    height={100}
                    src="/shared/GUJARATI 2.png"
                    alt="corporate lunch catering"
                  />
                  <div className="catering-menu_decs">
                    <h2 className="catering-menu_heading text-[28px] font-bold mb-2">
                      GUJARATI
                    </h2>
                    <ul className="mb-5 menu-list">
                      <li className="mb-2">Mostly vegetarian, representing the food culture of Gujarat in Western India. </li>
                      <li className="mb-2">Famous for its careful spice levels, and sweetness associated with almost all dishes. </li>
                       <li className="mb-2">Typical thali consists of a meal including Daal, Bhat (rice), Shak (vegetables), Roti/Puri, and a dessert.</li>
                        <li className="mb-2">Popular desserts include Keri no ras (A mango pulp), Shrikhand, Gajar Halwa, and Gulab Jamun.  </li>
                       <li>Provides a nutritious, delicious experience at every meal.</li>
                </ul>
                    <a
                      href="/shared/Gujarati.pdf"
                      target="_blank"
                      className="catering-menu_start-button bg-white rounded py-2 px-3 text-red-900"
                      rel="noopener noreferrer"
                      aria-label="Gujarati View menu, opens in a new tab"
                    >
                      View menu
                    </a>
                  </div>
                </div>
              </div>
              <div className="image-area-width">
                <div className="cat-right-onlyimg">
                  <Image
                    width={400}
                    height={370}
                    src="/shared/GUJARATI.png"
                    alt="GUJARATI"
                  />
                </div>
              </div>
            </div>
          </div>
        </article>

        <article className="green-area mb-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-wrap items-center justify-center relative">
              <div className="image-area-width">
                <div className="cat-left-onlyimg">
                  <Image
                    width={400}
                    height={370}
                    src="/shared/INDO CHINESE.png"
                    alt="INDO CHINESE"
                  />
                </div>
              </div>
              <div className="text-area-width">
                <div className="cat-right-img bg-red flex text-white">
                  <div className="catering-menu_decs">
                    <h2 className="catering-menu_heading text-[28px] font-bold mb-2">
                      INDO CHINESE
                    </h2>
                   <ul className="mb-5 menu-list">
                      <li className="mb-2">A combination of Indian and Chinese eating experiences and flavours.</li>
                      <li className="mb-2">The ‘Indian Chinese’ flavors come from ingredients like soy sauce, garlic, ginger and chili, and are arranged in ways that can create greedy and tangy, spicy, and packed snacks and dishes, like Chili Paneer, Hakka Noodles Manchurian and fried rice.</li>
                       <li className="mb-2">Very popular in street stall and party menu items due to its bold dark, salty flavours and quick cooking process. </li>
                       <li>Helps to appeal to both Indian eating people and people inclined toward Southeast Asian flavours.</li>
                </ul>
                    <a
                      href="/shared/Indo-Chinese.pdf"
                      target="_blank"
                      className="catering-menu_start-button bg-white rounded py-2 px-3 text-red-900"
                      rel="noopener noreferrer"
                      aria-label="Indo Chinese View menu, opens in a new tab"
                    >
                      View menu
                    </a>
                  </div>
                  <Image
                    width={200}
                    height={100}
                    src="/shared/INDO CHINESE 2.png"
                    alt="party catering"
                  />
                </div>
              </div>
            </div>
          </div>
        </article>

        <article className="pink-area">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-wrap items-center justify-center relative">
              <div className="text-area-width">
                <div className="cat-left-img bg-red flex text-white">
                  <Image
                    width={200}
                    height={100}
                    src="/shared/INTERNATIONAL FUSION 2.png"
                    alt="chinese food catering"
                  />
                  <div className="catering-menu_decs">
                    <h2 className="catering-menu_heading text-[28px] font-bold mb-2">
                      INTERNATIONAL FUSION
                    </h2>
                    <ul className="mb-5 menu-list">
                      <li className="mb-2">A hybrid of mixing worldwide ingredients with Indian/Asia, Thai and Mexican cooking styles.</li>
                      <li className="mb-2">An innovative take on traditional flavours (from all over the globe!).</li>
                       <li className="mb-2">Well recognised for their unique deep flavour, vibrancy of colour and artistic plate presentation.</li>
                        <li className="mb-2">Can be overwhelmed and broadened, by fusing Asian aspects into Western, Mediterranean or Latin dishes.</li>
                       <li>Perfect for occasions that require contemporary and culturally diverse menus.</li>
                </ul>
                    <a
                      href="/shared/INTERNATIONAL+FUSION.pdf"
                      target="_blank"
                      className="catering-menu_start-button bg-white rounded py-2 px-3 text-red-900"
                      rel="noopener noreferrer"
                      aria-label="International-fusion View menu, opens in a new tab"
                    >
                      View menu
                    </a>
                  </div>
                </div>
              </div>
              <div className="image-area-width">
                <div className="cat-right-onlyimg">
                  <Image
                    width={400}
                    height={370}
                    src="/shared/INTERNATIONAL FUSION.png"
                    alt="INTERNATIONAL FUSION"
                  />
                </div>
              </div>
            </div>
          </div>
        </article>
      </section>
    </>
  );
}
