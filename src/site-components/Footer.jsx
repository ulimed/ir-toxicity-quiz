"use client";
import React from "react";
import { DEVLINK_SCOPE_CLASS } from "./devlinkScope";
import Block from "./webflow_modules/Basic/components/Block";
import Heading from "./webflow_modules/Basic/components/Heading";
import Image from "./webflow_modules/Basic/components/Image";
import Link from "./webflow_modules/Basic/components/Link";
import List from "./webflow_modules/Basic/components/List";
import ListItem from "./webflow_modules/Basic/components/ListItem";
import Paragraph from "./webflow_modules/Basic/components/Paragraph";
import Section from "./webflow_modules/Layout/components/Section";
import * as _interactions from "./webflow_modules/interactions";

const _interactionsData = JSON.parse(
  '{"events":{"e-291":{"id":"e-291","name":"","animationType":"preset","eventTypeId":"SCROLL_INTO_VIEW","action":{"id":"","actionTypeId":"SLIDE_EFFECT","instant":false,"config":{"actionListId":"slideInBottom","autoStopEventId":"e-292"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"d6444479-b39f-c784-df74-c90a2d999921","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"d6444479-b39f-c784-df74-c90a2d999921","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":0,"direction":"BOTTOM","effectIn":true},"createdOn":1640682408511},"e-293":{"id":"e-293","name":"","animationType":"preset","eventTypeId":"SCROLL_INTO_VIEW","action":{"id":"","actionTypeId":"SLIDE_EFFECT","instant":false,"config":{"actionListId":"slideInBottom","autoStopEventId":"e-294"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"d6444479-b39f-c784-df74-c90a2d999924","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"d6444479-b39f-c784-df74-c90a2d999924","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":0,"direction":"BOTTOM","effectIn":true},"createdOn":1640682420636},"e-297":{"id":"e-297","name":"","animationType":"preset","eventTypeId":"SCROLL_INTO_VIEW","action":{"id":"","actionTypeId":"SLIDE_EFFECT","instant":false,"config":{"actionListId":"slideInBottom","autoStopEventId":"e-298"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"d6444479-b39f-c784-df74-c90a2d99994d","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"d6444479-b39f-c784-df74-c90a2d99994d","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":0,"direction":"BOTTOM","effectIn":true},"createdOn":1640682439535},"e-299":{"id":"e-299","name":"","animationType":"preset","eventTypeId":"SCROLL_INTO_VIEW","action":{"id":"","actionTypeId":"SLIDE_EFFECT","instant":false,"config":{"actionListId":"slideInBottom","autoStopEventId":"e-300"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"d6444479-b39f-c784-df74-c90a2d999960","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"d6444479-b39f-c784-df74-c90a2d999960","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":0,"direction":"BOTTOM","effectIn":true},"createdOn":1640682447135},"e-301":{"id":"e-301","name":"","animationType":"preset","eventTypeId":"SCROLL_INTO_VIEW","action":{"id":"","actionTypeId":"SLIDE_EFFECT","instant":false,"config":{"actionListId":"slideInBottom","autoStopEventId":"e-302"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"d6444479-b39f-c784-df74-c90a2d999973","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"d6444479-b39f-c784-df74-c90a2d999973","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":0,"direction":"BOTTOM","effectIn":true},"createdOn":1640682454575},"e-305":{"id":"e-305","name":"","animationType":"preset","eventTypeId":"SCROLL_INTO_VIEW","action":{"id":"","actionTypeId":"SLIDE_EFFECT","instant":false,"config":{"actionListId":"slideInBottom","autoStopEventId":"e-306"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"d6444479-b39f-c784-df74-c90a2d99995d","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"d6444479-b39f-c784-df74-c90a2d99995d","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":80,"direction":"BOTTOM","effectIn":true},"createdOn":1640682537937},"e-313":{"id":"e-313","name":"","animationType":"preset","eventTypeId":"SCROLL_INTO_VIEW","action":{"id":"","actionTypeId":"SLIDE_EFFECT","instant":false,"config":{"actionListId":"slideInBottom","autoStopEventId":"e-314"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"d6444479-b39f-c784-df74-c90a2d99996d","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"d6444479-b39f-c784-df74-c90a2d99996d","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":120,"direction":"BOTTOM","effectIn":true},"createdOn":1640682588642},"e-315":{"id":"e-315","name":"","animationType":"preset","eventTypeId":"SCROLL_INTO_VIEW","action":{"id":"","actionTypeId":"SLIDE_EFFECT","instant":false,"config":{"actionListId":"slideInBottom","autoStopEventId":"e-316"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"d6444479-b39f-c784-df74-c90a2d999967","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"d6444479-b39f-c784-df74-c90a2d999967","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":120,"direction":"BOTTOM","effectIn":true},"createdOn":1640682599050},"e-317":{"id":"e-317","name":"","animationType":"preset","eventTypeId":"SCROLL_INTO_VIEW","action":{"id":"","actionTypeId":"SLIDE_EFFECT","instant":false,"config":{"actionListId":"slideInBottom","autoStopEventId":"e-318"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"d6444479-b39f-c784-df74-c90a2d99997d","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"d6444479-b39f-c784-df74-c90a2d99997d","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":120,"direction":"BOTTOM","effectIn":true},"createdOn":1640682611229},"e-321":{"id":"e-321","name":"","animationType":"preset","eventTypeId":"SCROLL_INTO_VIEW","action":{"id":"","actionTypeId":"SLIDE_EFFECT","instant":false,"config":{"actionListId":"slideInBottom","autoStopEventId":"e-322"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"d6444479-b39f-c784-df74-c90a2d999954","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"d6444479-b39f-c784-df74-c90a2d999954","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":180,"direction":"BOTTOM","effectIn":true},"createdOn":1640682635080},"e-329":{"id":"e-329","name":"","animationType":"preset","eventTypeId":"SCROLL_INTO_VIEW","action":{"id":"","actionTypeId":"SLIDE_EFFECT","instant":false,"config":{"actionListId":"slideInBottom","autoStopEventId":"e-330"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"61bfb5cb-fb27-f187-0470-11f4b67d5233","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"61bfb5cb-fb27-f187-0470-11f4b67d5233","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":220,"direction":"BOTTOM","effectIn":true},"createdOn":1640682685564},"e-337":{"id":"e-337","name":"","animationType":"preset","eventTypeId":"SCROLL_INTO_VIEW","action":{"id":"","actionTypeId":"SLIDE_EFFECT","instant":false,"config":{"actionListId":"slideInBottom","autoStopEventId":"e-338"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"d6444479-b39f-c784-df74-c90a2d99997a","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"d6444479-b39f-c784-df74-c90a2d99997a","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":280,"direction":"BOTTOM","effectIn":true},"createdOn":1640682732039},"e-339":{"id":"e-339","name":"","animationType":"preset","eventTypeId":"SCROLL_INTO_VIEW","action":{"id":"","actionTypeId":"SLIDE_EFFECT","instant":false,"config":{"actionListId":"slideInBottom","autoStopEventId":"e-340"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"d6444479-b39f-c784-df74-c90a2d999925","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"d6444479-b39f-c784-df74-c90a2d999925","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":140,"direction":"BOTTOM","effectIn":true},"createdOn":1640682758008},"e-341":{"id":"e-341","name":"","animationType":"preset","eventTypeId":"SCROLL_INTO_VIEW","action":{"id":"","actionTypeId":"SLIDE_EFFECT","instant":false,"config":{"actionListId":"slideInBottom","autoStopEventId":"e-342"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"d6444479-b39f-c784-df74-c90a2d999927","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"d6444479-b39f-c784-df74-c90a2d999927","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":220,"direction":"BOTTOM","effectIn":true},"createdOn":1640682771968},"e-343":{"id":"e-343","name":"","animationType":"preset","eventTypeId":"SCROLL_INTO_VIEW","action":{"id":"","actionTypeId":"SLIDE_EFFECT","instant":false,"config":{"actionListId":"slideInBottom","autoStopEventId":"e-344"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"d6444479-b39f-c784-df74-c90a2d99992e","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"d6444479-b39f-c784-df74-c90a2d99992e","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":280,"direction":"BOTTOM","effectIn":true},"createdOn":1640682787142},"e-1275":{"id":"e-1275","name":"","animationType":"preset","eventTypeId":"SCROLL_INTO_VIEW","action":{"id":"","actionTypeId":"SLIDE_EFFECT","instant":false,"config":{"actionListId":"slideInBottom","autoStopEventId":"e-1276"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"626354b41c6e6169d4e0f2bb|c128a377-db2b-a9fa-176e-0ecdc1d3146f","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"626354b41c6e6169d4e0f2bb|c128a377-db2b-a9fa-176e-0ecdc1d3146f","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":220,"direction":"BOTTOM","effectIn":true},"createdOn":1651802093478},"e-1277":{"id":"e-1277","name":"","animationType":"preset","eventTypeId":"SCROLL_INTO_VIEW","action":{"id":"","actionTypeId":"SLIDE_EFFECT","instant":false,"config":{"actionListId":"slideInBottom","autoStopEventId":"e-1278"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"626354b41c6e6169d4e0f2bb|ff206545-60ef-9906-e834-7dc40ddc8951","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"626354b41c6e6169d4e0f2bb|ff206545-60ef-9906-e834-7dc40ddc8951","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":220,"direction":"BOTTOM","effectIn":true},"createdOn":1651802101155},"e-1433":{"id":"e-1433","name":"","animationType":"preset","eventTypeId":"SCROLL_INTO_VIEW","action":{"id":"","actionTypeId":"SLIDE_EFFECT","instant":false,"config":{"actionListId":"slideInBottom","autoStopEventId":"e-1434"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"626354b41c6e6169d4e0f2bb|d785cc8c-c3e5-4b92-149d-3ae3455be5bf","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"626354b41c6e6169d4e0f2bb|d785cc8c-c3e5-4b92-149d-3ae3455be5bf","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":0,"direction":"BOTTOM","effectIn":true},"createdOn":1661834190800},"e-1435":{"id":"e-1435","name":"","animationType":"preset","eventTypeId":"SCROLL_INTO_VIEW","action":{"id":"","actionTypeId":"SLIDE_EFFECT","instant":false,"config":{"actionListId":"slideInBottom","autoStopEventId":"e-1436"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"626354b41c6e6169d4e0f2bb|d785cc8c-c3e5-4b92-149d-3ae3455be5c1","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"626354b41c6e6169d4e0f2bb|d785cc8c-c3e5-4b92-149d-3ae3455be5c1","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":0,"direction":"BOTTOM","effectIn":true},"createdOn":1661834190800},"e-1437":{"id":"e-1437","name":"","animationType":"preset","eventTypeId":"SCROLL_INTO_VIEW","action":{"id":"","actionTypeId":"SLIDE_EFFECT","instant":false,"config":{"actionListId":"slideInBottom","autoStopEventId":"e-1438"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"626354b41c6e6169d4e0f2bb|581db0bc-184b-1f0a-a1e2-8939aade8010","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"626354b41c6e6169d4e0f2bb|581db0bc-184b-1f0a-a1e2-8939aade8010","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":80,"direction":"BOTTOM","effectIn":true},"createdOn":1661834252183},"e-1511":{"id":"e-1511","name":"","animationType":"preset","eventTypeId":"SCROLL_INTO_VIEW","action":{"id":"","actionTypeId":"SLIDE_EFFECT","instant":false,"config":{"actionListId":"slideInBottom","autoStopEventId":"e-1512"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"626354b41c6e614d0ae0f318|383ecc42-d212-fef7-1b4d-34ff80d9988e","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"626354b41c6e614d0ae0f318|383ecc42-d212-fef7-1b4d-34ff80d9988e","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":120,"direction":"BOTTOM","effectIn":true},"createdOn":1705818236929}},"actionLists":{"slideInBottom":{"id":"slideInBottom","useFirstGroupAsInitialState":true,"actionItemGroups":[{"actionItems":[{"actionTypeId":"STYLE_OPACITY","config":{"delay":0,"duration":0,"target":{"id":"N/A","appliesTo":"TRIGGER_ELEMENT","useEventTarget":true},"value":0}}]},{"actionItems":[{"actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"duration":0,"target":{"id":"N/A","appliesTo":"TRIGGER_ELEMENT","useEventTarget":true},"xValue":0,"yValue":100,"xUnit":"PX","yUnit":"PX","zUnit":"PX"}}]},{"actionItems":[{"actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"outQuart","duration":1000,"target":{"id":"N/A","appliesTo":"TRIGGER_ELEMENT","useEventTarget":true},"xValue":0,"yValue":0,"xUnit":"PX","yUnit":"PX","zUnit":"PX"}},{"actionTypeId":"STYLE_OPACITY","config":{"delay":0,"easing":"outQuart","duration":1000,"target":{"id":"N/A","appliesTo":"TRIGGER_ELEMENT","useEventTarget":true},"value":1}}]}]}},"site":{"mediaQueries":[{"key":"main","min":992,"max":10000},{"key":"medium","min":768,"max":991},{"key":"small","min":480,"max":767},{"key":"tiny","min":0,"max":479}]}}'
);

export function Footer({
  clinicDayText = "Tuesday - Saturday",
  clinicTimeText = "9 AM - 7 PM",
  footerLocationInfoText = (
    <>
      {"6415 San Felipe Street, Suite C"}
      <br />
      {"Houston, TX, USA"}
    </>
  ),
  footerPhoneNumberText = "T: (832) 975-7045",
  socialsLinkText = "",
  socialsLinkText2 = "",
  socialsLinkText3 = "",
  socialsLinkText4 = "",
  socialsLinkText5 = "",
}) {
  _interactions.useInteractions(_interactionsData);

  return (
    <div
      className={DEVLINK_SCOPE_CLASS}
      style={{
        display: "contents",
      }}
    >
      <Section
        className={"footer"}
        grid={{
          type: "section",
        }}
        id={"footer"}
        tag={"footer"}
      >
        <Block
          className={"footer-flex-container"}
          data-w-id={"d6444479-b39f-c784-df74-c90a2d999921"}
          tag={"div"}
        >
          <Block className={"footer-rela-info-container"} tag={"div"}>
            <Link
              block={""}
              button={false}
              className={"footer-logo-link"}
              options={{
                href: "#",
              }}
            >
              <Image
                alt={""}
                className={"footer-image"}
                data-w-id={"d6444479-b39f-c784-df74-c90a2d999924"}
                height={"auto"}
                src={
                  "https://cdn.prod.website-files.com/626354b31c6e615264e0f2b8/6267557cb41799d212196a6f_Iris%20wellness%20-%20transparent.png"
                }
                width={"auto"}
              />
              {"‍"}
            </Link>
            <Paragraph
              className={"footer-location-info footer-street-info"}
              data-w-id={"d6444479-b39f-c784-df74-c90a2d999925"}
            >
              {"6415 San Felipe Street, Suite C"}
              <br />
              {"Houston, TX, USA"}
            </Paragraph>
            <Block
              className={"footer-location-info"}
              data-w-id={"d6444479-b39f-c784-df74-c90a2d999927"}
              tag={"div"}
            >
              <Link
                block={""}
                button={false}
                className={"footer-phone-number"}
                options={{
                  href: "#",
                }}
              >
                {footerPhoneNumberText}
              </Link>
              <Block className={"text-block-19"} tag={"div"}>
                {"| E:"}
              </Block>
              <Link
                block={""}
                button={false}
                className={"footer-email"}
                options={{
                  href: "#",
                }}
              >
                {"info@iriswellness.center"}
              </Link>
            </Block>
            <Block
              className={"footer-socials"}
              data-w-id={"d6444479-b39f-c784-df74-c90a2d99992e"}
              tag={"div"}
            >
              <Link
                block={"inline"}
                button={false}
                className={"socials-link"}
                options={{
                  href: "https://twitter.com/IrisWellnessAcu",
                  target: "_blank",
                }}
              >
                <Image
                  alt={""}
                  className={"image-20"}
                  height={"auto"}
                  loading={"lazy"}
                  src={
                    "https://cdn.prod.website-files.com/626354b31c6e615264e0f2b8/65abb9c75faa95ea316bc333_Twiter.svg"
                  }
                  width={"auto"}
                />
              </Link>
              <Link
                block={""}
                button={false}
                className={"socials-link"}
                options={{
                  href: "https://www.instagram.com/iriswellnessacu/",
                  target: "_blank",
                }}
              >
                {socialsLinkText2}
              </Link>
              <Link
                block={""}
                button={false}
                className={"socials-link"}
                options={{
                  href: "https://www.linkedin.com/company/iriswellnesscenter/",
                  target: "_blank",
                }}
              >
                {socialsLinkText3}
              </Link>
              <Link
                block={""}
                button={false}
                className={"socials-link"}
                options={{
                  href: "#",
                  target: "_blank",
                }}
              >
                {socialsLinkText4}
              </Link>
              <Link
                block={""}
                button={false}
                className={"socials-link"}
                options={{
                  href: "https://www.facebook.com/profile.php?id=100086416871713",
                  target: "_blank",
                }}
              >
                {socialsLinkText5}
              </Link>
            </Block>
          </Block>
          <Block className={"footer-menu-list footer-menu-list-2"} tag={"div"}>
            <Heading
              className={"h4-heading-light"}
              data-w-id={"d6444479-b39f-c784-df74-c90a2d99994d"}
              tag={"h4"}
            >
              {"Services"}
            </Heading>
            <List tag={"ul"} unstyled={true}>
              <ListItem
                list={{
                  type: "",
                }}
              >
                <Link
                  block={""}
                  button={false}
                  className={"footer-link"}
                  data-w-id={"d6444479-b39f-c784-df74-c90a2d99995d"}
                  options={{
                    href: "/services/acupuncture",
                  }}
                >
                  {"Acupuncture"}
                </Link>
              </ListItem>
              <ListItem
                list={{
                  type: "",
                }}
              >
                <Link
                  block={""}
                  button={false}
                  className={"footer-link"}
                  data-w-id={"d6444479-b39f-c784-df74-c90a2d99996d"}
                  options={{
                    href: "/services/fire-cupping",
                  }}
                >
                  {"Fire Cupping"}
                </Link>
              </ListItem>
              <ListItem
                list={{
                  type: "",
                }}
              >
                <Link
                  block={""}
                  button={false}
                  className={"footer-link"}
                  data-w-id={"d6444479-b39f-c784-df74-c90a2d999954"}
                  options={{
                    href: "/services/functional-medicine",
                  }}
                >
                  {"Functional Medicine"}
                </Link>
              </ListItem>
              <ListItem
                list={{
                  type: "",
                }}
              >
                <Link
                  block={""}
                  button={false}
                  className={"footer-link"}
                  data-w-id={"61bfb5cb-fb27-f187-0470-11f4b67d5233"}
                  options={{
                    href: "/services/nutrition-consulting",
                  }}
                >
                  {"Nutrition Consulting"}
                </Link>
              </ListItem>
            </List>
            <Link
              block={""}
              button={false}
              className={"footer-link"}
              data-w-id={"c128a377-db2b-a9fa-176e-0ecdc1d3146f"}
              options={{
                href: "/services/bio-well-health-wellness-assessment",
              }}
            >
              {"Bio-Well Health &Wellness Assessment"}
            </Link>
            <Link
              block={""}
              button={false}
              className={"footer-link"}
              data-w-id={"ff206545-60ef-9906-e834-7dc40ddc8951"}
              options={{
                href: "/services/chinese-herbs-supplements",
              }}
            >
              {"Chinese Herbs & Supplements"}
            </Link>
          </Block>
          <Block className={"footer-menu-list footer-menu-list-3"} tag={"div"}>
            <Heading
              className={"h4-heading-light"}
              data-w-id={"d6444479-b39f-c784-df74-c90a2d999960"}
              tag={"h4"}
            >
              {"Our Clinic"}
            </Heading>
            <List tag={"ul"} unstyled={true}>
              <ListItem
                list={{
                  type: "",
                }}
              >
                <Link
                  block={""}
                  button={false}
                  className={"footer-link"}
                  data-w-id={"d6444479-b39f-c784-df74-c90a2d999967"}
                  options={{
                    href: "#",
                  }}
                >
                  {"About Us"}
                </Link>
                <Link
                  block={""}
                  button={false}
                  className={"footer-link"}
                  data-w-id={"383ecc42-d212-fef7-1b4d-34ff80d9988e"}
                  options={{
                    href: "#Team",
                  }}
                >
                  {"Gift Certificates"}
                </Link>
              </ListItem>
              <ListItem
                list={{
                  type: "",
                }}
              >
                <Link
                  block={""}
                  button={false}
                  className={"footer-link"}
                  data-w-id={"581db0bc-184b-1f0a-a1e2-8939aade8010"}
                  options={{
                    href: "#Location",
                    target: "_blank",
                  }}
                >
                  {"Our Location"}
                </Link>
              </ListItem>
              <ListItem
                list={{
                  type: "",
                }}
              >
                <Link
                  block={""}
                  button={false}
                  className={"footer-link"}
                  options={{
                    href: "#Location",
                  }}
                >
                  {"Patient Privacy"}
                </Link>
                <Link
                  block={""}
                  button={false}
                  className={"footer-link"}
                  options={{
                    href: "#Location",
                  }}
                >
                  {"FAQ"}
                </Link>
              </ListItem>
            </List>
          </Block>
          <Block className={"footer-menu-list"} tag={"div"}>
            <Heading
              className={"h4-heading-light"}
              data-w-id={"d6444479-b39f-c784-df74-c90a2d999973"}
              tag={"h4"}
            >
              {"Contact"}
            </Heading>
            <List tag={"ul"} unstyled={true}>
              <ListItem
                list={{
                  type: "",
                }}
              >
                <Link
                  block={""}
                  button={false}
                  className={"footer-link"}
                  data-w-id={"d6444479-b39f-c784-df74-c90a2d99997d"}
                  options={{
                    href: "https://iriswellness.janeapp.com/",
                    target: "_blank",
                  }}
                >
                  {"Appointments"}
                </Link>
              </ListItem>
              <ListItem
                list={{
                  type: "",
                }}
              >
                <Link
                  block={""}
                  button={false}
                  className={"footer-link"}
                  data-w-id={"d6444479-b39f-c784-df74-c90a2d99997a"}
                  options={{
                    href: "https://iriswellness.center/contact-us",
                  }}
                >
                  {"Contact Us"}
                </Link>
              </ListItem>
            </List>
          </Block>
          <Block className={"footer-menu-list"} tag={"div"}>
            <Block className={"clinic-hour-wrap"} tag={"div"}>
              <Heading className={"clinic_hour"} tag={"h4"}>
                {"Clinic Hours"}
              </Heading>
              <Block tag={"div"}>
                <Block
                  className={"clinic-day"}
                  data-w-id={"d785cc8c-c3e5-4b92-149d-3ae3455be5bf"}
                  tag={"div"}
                >
                  {"Open 7 Days"}
                </Block>
                <Block
                  className={"clinic-time"}
                  data-w-id={"d785cc8c-c3e5-4b92-149d-3ae3455be5c1"}
                  tag={"div"}
                >
                  <br />
                  {"10 AM - 6 PM"}
                </Block>
              </Block>
            </Block>
          </Block>
        </Block>
        <Block className={"footer-rights-wrapper"} tag={"div"}>
          <Block className={"footer-copyright"} tag={"div"}>
            <Link
              block={""}
              button={false}
              className={"footer-copyright-link"}
              options={{
                href: "#",
              }}
            >
              {"©Iris Wellness Center."}
            </Link>
            {" All Rights Reserved, 2026"}
          </Block>
        </Block>
      </Section>
    </div>
  );
}
