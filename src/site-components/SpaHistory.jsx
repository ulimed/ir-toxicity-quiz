"use client";
import React from "react";
import { DEVLINK_SCOPE_CLASS } from "./devlinkScope";
import Block from "./webflow_modules/Basic/components/Block";
import Heading from "./webflow_modules/Basic/components/Heading";
import Icon from "./webflow_modules/Icon/components/Icon";
import Image from "./webflow_modules/Basic/components/Image";
import Link from "./webflow_modules/Basic/components/Link";
import Section from "./webflow_modules/Layout/components/Section";
import SliderArrow from "./webflow_modules/Slider/components/SliderArrow";
import SliderMask from "./webflow_modules/Slider/components/SliderMask";
import SliderNav from "./webflow_modules/Slider/components/SliderNav";
import SliderSlide from "./webflow_modules/Slider/components/SliderSlide";
import SliderWrapper from "./webflow_modules/Slider/components/SliderWrapper";
import Span from "./webflow_modules/Basic/components/Span";
import * as _interactions from "./webflow_modules/interactions";

const _interactionsData = JSON.parse(
  '{"events":{"e-397":{"id":"e-397","name":"","animationType":"preset","eventTypeId":"SCROLL_INTO_VIEW","action":{"id":"","actionTypeId":"SLIDE_EFFECT","instant":false,"config":{"actionListId":"slideInBottom","autoStopEventId":"e-398"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"efa8b2ea-f9a9-2cd0-7115-f909e872fc20","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"efa8b2ea-f9a9-2cd0-7115-f909e872fc20","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":0,"direction":"BOTTOM","effectIn":true},"createdOn":1640683421289},"e-399":{"id":"e-399","name":"","animationType":"preset","eventTypeId":"SCROLL_INTO_VIEW","action":{"id":"","actionTypeId":"SLIDE_EFFECT","instant":false,"config":{"actionListId":"slideInBottom","autoStopEventId":"e-400"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"efa8b2ea-f9a9-2cd0-7115-f909e872fc28","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"efa8b2ea-f9a9-2cd0-7115-f909e872fc28","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":0,"direction":"BOTTOM","effectIn":true},"createdOn":1640683438906},"e-401":{"id":"e-401","name":"","animationType":"preset","eventTypeId":"SCROLL_INTO_VIEW","action":{"id":"","actionTypeId":"SLIDE_EFFECT","instant":false,"config":{"actionListId":"slideInBottom","autoStopEventId":"e-402"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"efa8b2ea-f9a9-2cd0-7115-f909e872fc2a","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"efa8b2ea-f9a9-2cd0-7115-f909e872fc2a","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":80,"direction":"BOTTOM","effectIn":true},"createdOn":1640683448938},"e-403":{"id":"e-403","name":"","animationType":"preset","eventTypeId":"SCROLL_INTO_VIEW","action":{"id":"","actionTypeId":"SLIDE_EFFECT","instant":false,"config":{"actionListId":"slideInBottom","autoStopEventId":"e-404"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"efa8b2ea-f9a9-2cd0-7115-f909e872fc2c","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"efa8b2ea-f9a9-2cd0-7115-f909e872fc2c","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":160,"direction":"BOTTOM","effectIn":true},"createdOn":1640683461186}},"actionLists":{"slideInBottom":{"id":"slideInBottom","useFirstGroupAsInitialState":true,"actionItemGroups":[{"actionItems":[{"actionTypeId":"STYLE_OPACITY","config":{"delay":0,"duration":0,"target":{"id":"N/A","appliesTo":"TRIGGER_ELEMENT","useEventTarget":true},"value":0}}]},{"actionItems":[{"actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"duration":0,"target":{"id":"N/A","appliesTo":"TRIGGER_ELEMENT","useEventTarget":true},"xValue":0,"yValue":100,"xUnit":"PX","yUnit":"PX","zUnit":"PX"}}]},{"actionItems":[{"actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"outQuart","duration":1000,"target":{"id":"N/A","appliesTo":"TRIGGER_ELEMENT","useEventTarget":true},"xValue":0,"yValue":0,"xUnit":"PX","yUnit":"PX","zUnit":"PX"}},{"actionTypeId":"STYLE_OPACITY","config":{"delay":0,"easing":"outQuart","duration":1000,"target":{"id":"N/A","appliesTo":"TRIGGER_ELEMENT","useEventTarget":true},"value":1}}]}]}},"site":{"mediaQueries":[{"key":"main","min":992,"max":10000},{"key":"medium","min":768,"max":991},{"key":"small","min":480,"max":767},{"key":"tiny","min":0,"max":479}]}}'
);

export function SpaHistory({}) {
  _interactions.useInteractions(_interactionsData);

  return (
    <div
      className={DEVLINK_SCOPE_CLASS}
      style={{
        display: "contents",
      }}
    >
      <Section
        className={"spa-history mask-overlay"}
        grid={{
          type: "section",
        }}
        tag={"div"}
      >
        <Heading
          className={"h2-small-light"}
          data-w-id={"efa8b2ea-f9a9-2cd0-7115-f909e872fc20"}
          tag={"h2"}
        >
          {"Our Spa History."}
        </Heading>
        <SliderWrapper
          animation={"slide"}
          autoMax={0}
          autoplay={false}
          className={"history-slider"}
          data-animation={"slide"}
          data-disable-swipe={"1"}
          data-duration={"1000"}
          data-easing={"ease-out"}
          data-infinite={"1"}
          data-nav-spacing={"80"}
          delay={4000}
          disableSwipe={true}
          duration={1000}
          easing={"ease-out"}
          hideArrows={false}
          iconArrows={true}
          infinite={true}
          navInvert={false}
          navNumbers={false}
          navRound={true}
          navShadow={false}
          navSpacing={15}
        >
          <SliderMask className={"mask-2"}>
            <SliderSlide className={"slide-8"} tag={"div"}>
              <Block className={"history-item-contents"} tag={"div"}>
                <Image
                  alt={"our history\n"}
                  className={"image-11"}
                  height={"284"}
                  loading={"lazy"}
                  src={
                    "https://cdn.prod.website-files.com/626354b31c6e615264e0f2b8/626354b41c6e613192e0f369_Rela-our-history.jpg"
                  }
                  width={"384"}
                />
                <Block className={"history-item-content"} tag={"div"}>
                  <Heading
                    className={"heading-4"}
                    data-w-id={"efa8b2ea-f9a9-2cd0-7115-f909e872fc28"}
                    tag={"h4"}
                  >
                    {"Our Great Opening in New York"}
                  </Heading>
                  <Block
                    className={"banner-description history-item-description"}
                    data-w-id={"efa8b2ea-f9a9-2cd0-7115-f909e872fc2a"}
                    tag={"div"}
                  >
                    {
                      "The Spa Center Rela is where tradition meets modern health and beauty. This 8,000 square foot oasis for wellness is located in New York. The Spa at Rela combines all aspects of spa, beauty, and wellness to create a full service menu with both classic and trending services."
                    }
                  </Block>
                  <Link
                    block={""}
                    button={false}
                    className={
                      "learn-more-inline-button learn-more-inline-button-light"
                    }
                    data-w-id={"efa8b2ea-f9a9-2cd0-7115-f909e872fc2c"}
                    options={{
                      href: "https://iriswellness.center/template/experience",
                    }}
                  >
                    {"LEARN MORE"}
                    <Span className={"text-span-2"}>{" "}</Span>
                  </Link>
                </Block>
              </Block>
            </SliderSlide>
            <SliderSlide className={"slide-8"} tag={"div"}>
              <Block className={"history-item-contents"} tag={"div"}>
                <Image
                  alt={"our history "}
                  className={"image-11"}
                  height={"284"}
                  loading={"lazy"}
                  src={
                    "https://cdn.prod.website-files.com/626354b31c6e615264e0f2b8/626354b41c6e612cc3e0f36b_Rela-our-history.jpg"
                  }
                  width={"384"}
                />
                <Block className={"history-item-content"} tag={"div"}>
                  <Heading className={"heading-4"} tag={"h4"}>
                    {"We Opened New Ways for Your Relax"}
                  </Heading>
                  <Block
                    className={"banner-description history-item-description"}
                    tag={"div"}
                  >
                    {
                      "As leaders in anti-aging skincare, wellness and beauty, we thrive on providing our clients with ultimate care, exceeding their ultimate wellness goals. We are proud to offer exclusive and specialized German technology based treatments that provide incredible results and benefits to your skin health."
                    }
                  </Block>
                  <Link
                    block={""}
                    button={false}
                    className={
                      "learn-more-inline-button learn-more-inline-button-light"
                    }
                    options={{
                      href: "https://iriswellness.center/template/sauna-rooms",
                    }}
                  >
                    {"LEARN MORE"}
                    <Span className={"text-span-2"}>{" "}</Span>
                  </Link>
                </Block>
              </Block>
            </SliderSlide>
            <SliderSlide className={"slide-8"} tag={"div"}>
              <Block className={"history-item-contents"} tag={"div"}>
                <Image
                  alt={"our history 3"}
                  className={"image-11"}
                  height={"284"}
                  loading={"lazy"}
                  src={
                    "https://cdn.prod.website-files.com/626354b31c6e615264e0f2b8/626354b41c6e611825e0f36c_our-history3.jpg"
                  }
                  width={"384"}
                />
                <Block className={"history-item-content"} tag={"div"}>
                  <Heading className={"heading-4"} tag={"h4"}>
                    {"Our Second Spa Center Opened in Rotterdam"}
                  </Heading>
                  <Block
                    className={"banner-description history-item-description"}
                    tag={"div"}
                  >
                    {
                      "Our highly trained estheticians hone their expertise with breakthrough techniques and the most advanced and non-invasive technology. We are a sanctuary, providing a peaceful space of wellness, beauty and overall health. Our passionate and nurturing staff will treat you to the best in relaxation."
                    }
                  </Block>
                  <Link
                    block={""}
                    button={false}
                    className={
                      "learn-more-inline-button learn-more-inline-button-light"
                    }
                    options={{
                      href: "https://iriswellness.center/template/experts",
                    }}
                  >
                    {"LEARN MORE"}
                    <Span className={"text-span-2"}>{" "}</Span>
                  </Link>
                </Block>
              </Block>
            </SliderSlide>
            <SliderSlide className={"slide-8"} tag={"div"}>
              <Block className={"history-item-contents"} tag={"div"}>
                <Image
                  alt={"our history 5\n"}
                  className={"image-11"}
                  height={"284"}
                  loading={"lazy"}
                  src={
                    "https://cdn.prod.website-files.com/626354b31c6e615264e0f2b8/626354b41c6e614158e0f36d_Rela-our-history4.jpg"
                  }
                  width={"384"}
                />
                <Block className={"history-item-content"} tag={"div"}>
                  <Heading className={"heading-4"} tag={"h4"}>
                    {"We Added New Progressive Services"}
                  </Heading>
                  <Block
                    className={"banner-description history-item-description"}
                    tag={"div"}
                  >
                    {
                      "We welcome each and every guest to the Rela as a member of our Community Center. We provide a welcoming and inclusive space for all humans. Our grounds are open for members to come and relax in, when they need some time away from the hustle and bustle. Meditate, stretch, unwind, whatever."
                    }
                  </Block>
                  <Link
                    block={""}
                    button={false}
                    className={
                      "learn-more-inline-button learn-more-inline-button-light"
                    }
                    options={{
                      href: "#",
                    }}
                  >
                    {"LEARN MORE"}
                    <Span className={"text-span-2"}>{" "}</Span>
                  </Link>
                </Block>
              </Block>
            </SliderSlide>
            <SliderSlide className={"slide-8"} tag={"div"}>
              <Block className={"history-item-contents"} tag={"div"}>
                <Image
                  alt={"our history 5"}
                  className={"image-11"}
                  height={"284"}
                  loading={"lazy"}
                  src={
                    "https://cdn.prod.website-files.com/626354b31c6e615264e0f2b8/626354b41c6e6100a8e0f36e_Rela-our-history5.jpg"
                  }
                  width={"384"}
                />
                <Block className={"history-item-content"} tag={"div"}>
                  <Heading className={"heading-4"} tag={"h4"}>
                    {"Our Third Spa Center Opened in Madrid"}
                  </Heading>
                  <Block
                    className={"banner-description history-item-description"}
                    tag={"div"}
                  >
                    {
                      "Rela Spa combines ancient traditions with the most renowned and up-to-date technologies, in a context where beauty and the charming surrounding environment encourage healthy living, in harmony with the rhythms and cycles of nature."
                    }
                  </Block>
                  <Link
                    block={""}
                    button={false}
                    className={
                      "learn-more-inline-button learn-more-inline-button-light"
                    }
                    options={{
                      href: "https://iriswellness.center/template/reviews",
                    }}
                  >
                    {"LEARN MORE"}
                    <Span className={"text-span-2"}>{" "}</Span>
                  </Link>
                </Block>
              </Block>
            </SliderSlide>
            <SliderSlide className={"slide-8"} tag={"div"}>
              <Block className={"history-item-contents"} tag={"div"}>
                <Image
                  alt={"our history 6"}
                  className={"image-11"}
                  height={"284"}
                  loading={"lazy"}
                  src={
                    "https://cdn.prod.website-files.com/626354b31c6e615264e0f2b8/626354b41c6e617077e0f36f_Rela-our-history6.jpg"
                  }
                  width={"384"}
                />
                <Block className={"history-item-content"} tag={"div"}>
                  <Heading className={"heading-4"} tag={"h4"}>
                    {"New Experience in Medical Sphere"}
                  </Heading>
                  <Block
                    className={"banner-description history-item-description"}
                    tag={"div"}
                  >
                    {
                      "Offers a classical circuit developing along a number of bathtubs and sensory showers, a bio-sauna, Finnish sauna, steam bath, ice waterfall, sound bath, Kneipp circuit, swimming pool with water jets and water blades, whirlpool seats and a relaxation area."
                    }
                  </Block>
                  <Link
                    block={""}
                    button={false}
                    className={
                      "learn-more-inline-button learn-more-inline-button-light"
                    }
                    options={{
                      href: "#",
                    }}
                  >
                    {"LEARN MORE"}
                    <Span className={"text-span-2"}>{" "}</Span>
                  </Link>
                </Block>
              </Block>
            </SliderSlide>
            <SliderSlide className={"slide-8"} tag={"div"}>
              <Block className={"history-item-contents"} tag={"div"}>
                <Image
                  alt={"our history 7"}
                  className={"image-11"}
                  height={"284"}
                  loading={"lazy"}
                  src={
                    "https://cdn.prod.website-files.com/626354b31c6e615264e0f2b8/626354b41c6e612270e0f370_Rela-our-history7.jpg"
                  }
                  width={"384"}
                />
                <Block className={"history-item-content"} tag={"div"}>
                  <Heading className={"heading-4"} tag={"h4"}>
                    {"Our Fourth Spa Center Opened in Kyoto"}
                  </Heading>
                  <Block
                    className={"banner-description history-item-description"}
                    tag={"div"}
                  >
                    {
                      "Numerous types of massages are available, from gentle, light sessions to more vigorous treatments, designed to invigorate, to enjoy alone or as a couple - to pamper yourself alongside your loved one. Our massages include LomiLomi Hawaiian, Thai and Swedish massage, reflexology, etc."
                    }
                  </Block>
                  <Link
                    block={""}
                    button={false}
                    className={
                      "learn-more-inline-button learn-more-inline-button-light"
                    }
                    options={{
                      href: "#",
                    }}
                  >
                    {"LEARN MORE"}
                    <Span className={"text-span-2"}>{" "}</Span>
                  </Link>
                </Block>
              </Block>
            </SliderSlide>
          </SliderMask>
          <SliderArrow className={"left-arrow-11"} dir={"left"}>
            <Icon
              widget={{
                type: "icon",
                icon: "slider-left",
              }}
            />
          </SliderArrow>
          <SliderArrow className={"right-arrow-3"} dir={"right"}>
            <Icon
              className={"icon-11"}
              widget={{
                type: "icon",
                icon: "slider-right",
              }}
            />
          </SliderArrow>
          <SliderNav className={"slide-nav-4 navigation-item"} />
        </SliderWrapper>
      </Section>
    </div>
  );
}
