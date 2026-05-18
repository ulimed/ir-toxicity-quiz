"use client";
import React from "react";
import { DEVLINK_SCOPE_CLASS } from "./devlinkScope";
import Block from "./webflow_modules/Basic/components/Block";
import Image from "./webflow_modules/Basic/components/Image";
import Link from "./webflow_modules/Basic/components/Link";
import Section from "./webflow_modules/Layout/components/Section";
import * as _interactions from "./webflow_modules/interactions";

const _interactionsData = JSON.parse(
  '{"events":{"e-1313":{"id":"e-1313","name":"","animationType":"preset","eventTypeId":"SCROLL_INTO_VIEW","action":{"id":"","actionTypeId":"SLIDE_EFFECT","instant":false,"config":{"actionListId":"slideInBottom","autoStopEventId":"e-1314"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"626354b41c6e6169d4e0f2bb|6dcf9255-202e-901c-a48c-1cf8c01c1b00","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"626354b41c6e6169d4e0f2bb|6dcf9255-202e-901c-a48c-1cf8c01c1b00","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":0,"direction":"BOTTOM","effectIn":true},"createdOn":1661579105099},"e-1403":{"id":"e-1403","name":"","animationType":"preset","eventTypeId":"SCROLL_INTO_VIEW","action":{"id":"","actionTypeId":"SLIDE_EFFECT","instant":false,"config":{"actionListId":"slideInBottom","autoStopEventId":"e-1404"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"bf6409b1-2ea3-0f16-e0aa-87c37fac8e2f","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"bf6409b1-2ea3-0f16-e0aa-87c37fac8e2f","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":100,"direction":"BOTTOM","effectIn":true},"createdOn":1661681671970},"e-1405":{"id":"e-1405","name":"","animationType":"preset","eventTypeId":"SCROLL_INTO_VIEW","action":{"id":"","actionTypeId":"SLIDE_EFFECT","instant":false,"config":{"actionListId":"slideInBottom","autoStopEventId":"e-1406"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"cd745419-6d9d-0bdd-52f4-a8a504d894ec","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"cd745419-6d9d-0bdd-52f4-a8a504d894ec","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":150,"direction":"BOTTOM","effectIn":true},"createdOn":1661681683755},"e-1407":{"id":"e-1407","name":"","animationType":"preset","eventTypeId":"SCROLL_INTO_VIEW","action":{"id":"","actionTypeId":"SLIDE_EFFECT","instant":false,"config":{"actionListId":"slideInBottom","autoStopEventId":"e-1408"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"5d1c1886-4cca-3e07-99c7-80cd4b628175","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"5d1c1886-4cca-3e07-99c7-80cd4b628175","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":200,"direction":"BOTTOM","effectIn":true},"createdOn":1661681695061},"e-1409":{"id":"e-1409","name":"","animationType":"preset","eventTypeId":"SCROLL_INTO_VIEW","action":{"id":"","actionTypeId":"SLIDE_EFFECT","instant":false,"config":{"actionListId":"slideInBottom","autoStopEventId":"e-1410"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"89bb1341-9357-6e98-5b5d-2c5cb62d69db","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"89bb1341-9357-6e98-5b5d-2c5cb62d69db","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":250,"direction":"BOTTOM","effectIn":true},"createdOn":1661681703677}},"actionLists":{"slideInBottom":{"id":"slideInBottom","useFirstGroupAsInitialState":true,"actionItemGroups":[{"actionItems":[{"actionTypeId":"STYLE_OPACITY","config":{"delay":0,"duration":0,"target":{"id":"N/A","appliesTo":"TRIGGER_ELEMENT","useEventTarget":true},"value":0}}]},{"actionItems":[{"actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"duration":0,"target":{"id":"N/A","appliesTo":"TRIGGER_ELEMENT","useEventTarget":true},"xValue":0,"yValue":100,"xUnit":"PX","yUnit":"PX","zUnit":"PX"}}]},{"actionItems":[{"actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"outQuart","duration":1000,"target":{"id":"N/A","appliesTo":"TRIGGER_ELEMENT","useEventTarget":true},"xValue":0,"yValue":0,"xUnit":"PX","yUnit":"PX","zUnit":"PX"}},{"actionTypeId":"STYLE_OPACITY","config":{"delay":0,"easing":"outQuart","duration":1000,"target":{"id":"N/A","appliesTo":"TRIGGER_ELEMENT","useEventTarget":true},"value":1}}]}]}},"site":{"mediaQueries":[{"key":"main","min":992,"max":10000},{"key":"medium","min":768,"max":991},{"key":"small","min":480,"max":767},{"key":"tiny","min":0,"max":479}]}}'
);

export function Partners({}) {
  _interactions.useInteractions(_interactionsData);

  return (
    <div
      className={DEVLINK_SCOPE_CLASS}
      style={{
        display: "contents",
      }}
    >
      <Section
        className={"our-partners"}
        grid={{
          type: "section",
        }}
        tag={"div"}
      >
        <Block className={"our-partners-list hidden"} tag={"div"}>
          <Link
            block={"inline"}
            button={false}
            className={"our-partners-item"}
            data-w-id={"6dcf9255-202e-901c-a48c-1cf8c01c1b00"}
            options={{
              href: "https://iriswellness.center/template/reviews",
            }}
          >
            <Image
              alt={""}
              className={"our-partners-brand"}
              height={"auto"}
              loading={"lazy"}
              src={
                "https://cdn.prod.website-files.com/626354b31c6e615264e0f2b8/630b03a17ce1c2ca81dfe020_simple%20feather.png"
              }
              width={"auto"}
            />
          </Link>
          <Link
            block={"inline"}
            button={false}
            className={"our-partners-item"}
            data-w-id={"bf6409b1-2ea3-0f16-e0aa-87c37fac8e2f"}
            options={{
              href: "https://iriswellness.center/template/reviews",
            }}
          >
            <Image
              alt={""}
              className={"our-partners-brand"}
              height={"auto"}
              loading={"lazy"}
              src={
                "https://cdn.prod.website-files.com/626354b31c6e615264e0f2b8/630b03a17ce1c2ca81dfe020_simple%20feather.png"
              }
              width={"auto"}
            />
          </Link>
          <Link
            block={"inline"}
            button={false}
            className={"our-partners-item"}
            data-w-id={"cd745419-6d9d-0bdd-52f4-a8a504d894ec"}
            options={{
              href: "https://iriswellness.center/template/reviews",
            }}
          >
            <Image
              alt={""}
              className={"our-partners-brand"}
              height={"auto"}
              loading={"lazy"}
              src={
                "https://cdn.prod.website-files.com/626354b31c6e615264e0f2b8/630b03a17ce1c2ca81dfe020_simple%20feather.png"
              }
              width={"auto"}
            />
          </Link>
          <Link
            block={"inline"}
            button={false}
            className={"our-partners-item"}
            data-w-id={"5d1c1886-4cca-3e07-99c7-80cd4b628175"}
            options={{
              href: "https://iriswellness.center/template/reviews",
            }}
          >
            <Image
              alt={""}
              className={"our-partners-brand"}
              height={"auto"}
              loading={"lazy"}
              src={
                "https://cdn.prod.website-files.com/626354b31c6e615264e0f2b8/630b03a17ce1c2ca81dfe020_simple%20feather.png"
              }
              width={"auto"}
            />
          </Link>
          <Link
            block={"inline"}
            button={false}
            className={"our-partners-item"}
            data-w-id={"89bb1341-9357-6e98-5b5d-2c5cb62d69db"}
            options={{
              href: "https://iriswellness.center/template/reviews",
            }}
          >
            <Image
              alt={""}
              className={"our-partners-brand"}
              height={"auto"}
              loading={"lazy"}
              src={
                "https://cdn.prod.website-files.com/626354b31c6e615264e0f2b8/630b03a17ce1c2ca81dfe020_simple%20feather.png"
              }
              width={"auto"}
            />
          </Link>
        </Block>
      </Section>
    </div>
  );
}
