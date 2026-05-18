"use client";
import React from "react";
import { DEVLINK_SCOPE_CLASS } from "./devlinkScope";
import Block from "./webflow_modules/Basic/components/Block";
import FormButton from "./webflow_modules/Form/components/FormButton";
import FormErrorMessage from "./webflow_modules/Form/components/FormErrorMessage";
import FormForm from "./webflow_modules/Form/components/FormForm";
import FormSuccessMessage from "./webflow_modules/Form/components/FormSuccessMessage";
import FormTextarea from "./webflow_modules/Form/components/FormTextarea";
import FormTextInput from "./webflow_modules/Form/components/FormTextInput";
import FormWrapper from "./webflow_modules/Form/components/FormWrapper";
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
  '{"events":{"e-405":{"id":"e-405","name":"","animationType":"preset","eventTypeId":"SCROLL_INTO_VIEW","action":{"id":"","actionTypeId":"SLIDE_EFFECT","instant":false,"config":{"actionListId":"slideInBottom","autoStopEventId":"e-406"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"5cf744bd-bd73-2c88-fa66-6fe5e73d6e48","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"5cf744bd-bd73-2c88-fa66-6fe5e73d6e48","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":0,"direction":"BOTTOM","effectIn":true},"createdOn":1640684088405},"e-407":{"id":"e-407","name":"","animationType":"preset","eventTypeId":"SCROLL_INTO_VIEW","action":{"id":"","actionTypeId":"SLIDE_EFFECT","instant":false,"config":{"actionListId":"slideInBottom","autoStopEventId":"e-408"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"5cf744bd-bd73-2c88-fa66-6fe5e73d6df9","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"5cf744bd-bd73-2c88-fa66-6fe5e73d6df9","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":0,"direction":"BOTTOM","effectIn":true},"createdOn":1640684139892},"e-409":{"id":"e-409","name":"","animationType":"preset","eventTypeId":"SCROLL_INTO_VIEW","action":{"id":"","actionTypeId":"SLIDE_EFFECT","instant":false,"config":{"actionListId":"slideInBottom","autoStopEventId":"e-410"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"5cf744bd-bd73-2c88-fa66-6fe5e73d6dfb","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"5cf744bd-bd73-2c88-fa66-6fe5e73d6dfb","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":100,"direction":"BOTTOM","effectIn":true},"createdOn":1640684148925},"e-421":{"id":"e-421","name":"","animationType":"preset","eventTypeId":"SCROLL_INTO_VIEW","action":{"id":"","actionTypeId":"SLIDE_EFFECT","instant":false,"config":{"actionListId":"slideInBottom","autoStopEventId":"e-422"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"5cf744bd-bd73-2c88-fa66-6fe5e73d6df8","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"5cf744bd-bd73-2c88-fa66-6fe5e73d6df8","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":0,"direction":"BOTTOM","effectIn":true},"createdOn":1640684958517}},"actionLists":{"slideInBottom":{"id":"slideInBottom","useFirstGroupAsInitialState":true,"actionItemGroups":[{"actionItems":[{"actionTypeId":"STYLE_OPACITY","config":{"delay":0,"duration":0,"target":{"id":"N/A","appliesTo":"TRIGGER_ELEMENT","useEventTarget":true},"value":0}}]},{"actionItems":[{"actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"duration":0,"target":{"id":"N/A","appliesTo":"TRIGGER_ELEMENT","useEventTarget":true},"xValue":0,"yValue":100,"xUnit":"PX","yUnit":"PX","zUnit":"PX"}}]},{"actionItems":[{"actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"outQuart","duration":1000,"target":{"id":"N/A","appliesTo":"TRIGGER_ELEMENT","useEventTarget":true},"xValue":0,"yValue":0,"xUnit":"PX","yUnit":"PX","zUnit":"PX"}},{"actionTypeId":"STYLE_OPACITY","config":{"delay":0,"easing":"outQuart","duration":1000,"target":{"id":"N/A","appliesTo":"TRIGGER_ELEMENT","useEventTarget":true},"value":1}}]}]}},"site":{"mediaQueries":[{"key":"main","min":992,"max":10000},{"key":"medium","min":768,"max":991},{"key":"small","min":480,"max":767},{"key":"tiny","min":0,"max":479}]}}'
);

export function GetInTouch({}) {
  _interactions.useInteractions(_interactionsData);

  return (
    <div
      className={DEVLINK_SCOPE_CLASS}
      style={{
        display: "contents",
      }}
    >
      <Section
        className={"get-in-touch home-2-get-in-touch"}
        grid={{
          type: "section",
        }}
        tag={"div"}
      >
        <Block className={"get-in-touch-info"} tag={"div"}>
          <Block
            className={"get-in-touch-slider-block"}
            data-w-id={"5cf744bd-bd73-2c88-fa66-6fe5e73d6df8"}
            tag={"div"}
          >
            <Heading
              className={"h2-heading-dark get-in-touch-heading"}
              data-w-id={"5cf744bd-bd73-2c88-fa66-6fe5e73d6df9"}
              tag={"h2"}
            >
              {"We would love to start healing you!"}
            </Heading>
            <Heading
              className={"h5-heading-light"}
              data-w-id={"5cf744bd-bd73-2c88-fa66-6fe5e73d6dfb"}
              tag={"h5"}
            >
              {
                "Interested in our acupuncture and functional medicine services? "
              }
              <br />
              {
                "We would love to be your partner on your health &wellness journey."
              }
            </Heading>
            <SliderWrapper
              animation={"slide"}
              autoMax={0}
              autoplay={true}
              className={"slider-2"}
              data-animation={"slide"}
              data-autoplay={"1"}
              data-delay={"4000"}
              data-duration={"500"}
              data-infinite={"1"}
              delay={4000}
              disableSwipe={false}
              duration={500}
              easing={"ease"}
              hideArrows={true}
              iconArrows={true}
              infinite={true}
              navInvert={false}
              navNumbers={false}
              navRound={true}
              navShadow={false}
              navSpacing={3}
            >
              <SliderMask className={"mask-4"}>
                <SliderSlide className={"slide-9"} tag={"div"}>
                  <Heading
                    className={"heading-h4-big get-in-touch-slider-heading"}
                    tag={"h4"}
                  >
                    {"Houston, TX"}
                  </Heading>
                  <Block className={"get-in-touch-company-info"} tag={"div"}>
                    <Block className={"get-in-touch-icon"} tag={"div"}>
                      <Image
                        alt={"pin-icon"}
                        height={"16"}
                        loading={"lazy"}
                        src={
                          "https://cdn.prod.website-files.com/626354b31c6e615264e0f2b8/626354b41c6e61ae0ee0f2f8_placeholder%20(1).png"
                        }
                        width={"14"}
                      />
                    </Block>
                    <Link
                      block={""}
                      button={false}
                      className={"get-in-touch-info-text"}
                      options={{
                        href: "tel:28475675765",
                      }}
                    >
                      {"6415 San Felipe Street, Suite C Houston, TX, USA"}
                    </Link>
                  </Block>
                  <Block className={"get-in-touch-company-info"} tag={"div"}>
                    <Block className={"get-in-touch-icon"} tag={"div"}>
                      <Image
                        alt={"phone-icon"}
                        height={"12"}
                        loading={"lazy"}
                        src={
                          "https://cdn.prod.website-files.com/626354b31c6e615264e0f2b8/626354b41c6e615720e0f307_call.png"
                        }
                        width={"12"}
                      />
                    </Block>
                    <Link
                      block={""}
                      button={false}
                      className={"get-in-touch-info-text"}
                      options={{
                        href: "tel:28475675765",
                      }}
                    >
                      {"832-975-7045"}
                    </Link>
                  </Block>
                  <Block className={"get-in-touch-company-info"} tag={"div"}>
                    <Block className={"get-in-touch-icon"} tag={"div"}>
                      <Image
                        alt={"mail-icon"}
                        height={"16"}
                        loading={"lazy"}
                        src={
                          "https://cdn.prod.website-files.com/626354b31c6e615264e0f2b8/626354b41c6e61ad47e0f31b_mail.png"
                        }
                        width={"14"}
                      />
                    </Block>
                    <Link
                      block={""}
                      button={false}
                      className={"get-in-touch-info-text"}
                      options={{
                        href: "mailto:spacenter@rela.com?subject=spacenter%40rela.com",
                      }}
                    >
                      {"info@iriswellness.center"}
                    </Link>
                  </Block>
                </SliderSlide>
              </SliderMask>
              <SliderNav className={"slide-nav-5"} />
            </SliderWrapper>
            <Block className={"get-in-touch-socials"} tag={"div"}>
              <Link
                block={""}
                button={false}
                className={"socials-item"}
                options={{
                  href: "https://www.instagram.com/iriswellnessacu/",
                }}
                rel={"noopener noreferrer"}
              >
                {" INSTAGRAM"}
              </Link>
              <Link
                block={""}
                button={false}
                className={"socials-item"}
                options={{
                  href: "#",
                  target: "_blank",
                }}
                rel={"noopener noreferrer"}
              >
                <Span className={"text-span-4"}>{""}</Span>
                {" TWITTER"}
              </Link>
              <Link
                block={""}
                button={false}
                className={"socials-item"}
                options={{
                  href: "https://www.linkedin.com/company/iriswellnesscenter",
                  target: "_blank",
                }}
                rel={"noopener noreferrer"}
              >
                <Span className={"text-span-4"}>{""}</Span>
                {" LINKEDIN"}
              </Link>
            </Block>
          </Block>
          <Block className={"get-in-touch-form-block"} tag={"div"}>
            <FormWrapper
              className={"equiry-form-block"}
              data-w-id={"5cf744bd-bd73-2c88-fa66-6fe5e73d6e48"}
            >
              <Heading
                className={"h3-heading-dark equiry-form-heading"}
                tag={"h3"}
              >
                {"Get in touch with us."}
              </Heading>
              <FormForm
                className={"equiry-form"}
                data-name={"Email Form"}
                id={"email-form"}
                method={"get"}
                name={"email-form"}
              >
                <Block className={"equiry-input-content"} tag={"div"}>
                  <FormTextInput
                    autoFocus={false}
                    className={"equiry-input"}
                    data-name={"Name 3"}
                    disabled={false}
                    id={"name-3"}
                    maxLength={256}
                    name={"name-3"}
                    placeholder={"First Name*"}
                    required={true}
                    type={"text"}
                  />
                </Block>
                <Block className={"equiry-input-content"} tag={"div"}>
                  <FormTextInput
                    autoFocus={false}
                    className={"equiry-input"}
                    data-name={"Affiliation 2"}
                    disabled={false}
                    id={"Affiliation-2"}
                    maxLength={256}
                    name={"Affiliation-2"}
                    placeholder={"Last Name*"}
                    required={true}
                    type={"text"}
                  />
                </Block>
                <Block className={"equiry-input-content"} tag={"div"}>
                  <FormTextInput
                    autoFocus={false}
                    className={"equiry-input"}
                    data-name={"Email 2"}
                    disabled={false}
                    id={"Email-2"}
                    maxLength={256}
                    name={"Email-2"}
                    placeholder={"Email*"}
                    required={true}
                    type={"email"}
                  />
                </Block>
                <Block className={"equiry-input-content"} tag={"div"}>
                  <FormTextInput
                    autoFocus={false}
                    className={"equiry-input"}
                    data-name={"Number 2"}
                    disabled={false}
                    id={"Number-2"}
                    maxLength={256}
                    name={"Number-2"}
                    placeholder={"Phone*"}
                    required={true}
                    type={"tel"}
                  />
                </Block>
                <Block className={"equiry-input-content"} tag={"div"}>
                  <FormTextInput
                    autoFocus={false}
                    className={"equiry-input"}
                    data-name={"Name 2"}
                    disabled={false}
                    id={"name-2"}
                    maxLength={256}
                    name={"name-2"}
                    placeholder={"Subject*"}
                    required={true}
                    type={"text"}
                  />
                </Block>
                <FormTextarea
                  autoFocus={false}
                  className={
                    "equiry-textarea w-node-_5cf744bd-bd73-2c88-fa66-6fe5e73d6e5a-e73d6df6"
                  }
                  data-name={"Your Message 2"}
                  id={"Your-Message-2"}
                  maxLength={5000}
                  name={"Your-Message-2"}
                  placeholder={"Your Message"}
                  required={false}
                />
                <FormButton
                  className={"submit-button"}
                  data-wait={"Please wait..."}
                  type={"submit"}
                  value={"SUBMIT MESSAGE"}
                />
              </FormForm>
              <FormSuccessMessage>
                <Block tag={"div"}>
                  {"Thank you! Your submission has been received!"}
                </Block>
              </FormSuccessMessage>
              <FormErrorMessage>
                <Block tag={"div"}>
                  {"Oops! Something went wrong while submitting the form."}
                </Block>
              </FormErrorMessage>
            </FormWrapper>
          </Block>
        </Block>
      </Section>
    </div>
  );
}
