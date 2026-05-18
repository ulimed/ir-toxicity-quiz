"use client";
import React from "react";
import { DEVLINK_SCOPE_CLASS } from "./devlinkScope";
import Block from "./webflow_modules/Basic/components/Block";
import Icon from "./webflow_modules/Icon/components/Icon";
import Image from "./webflow_modules/Basic/components/Image";
import Link from "./webflow_modules/Basic/components/Link";
import NavbarBrand from "./webflow_modules/Navbar/components/NavbarBrand";
import NavbarButton from "./webflow_modules/Navbar/components/NavbarButton";
import NavbarContainer from "./webflow_modules/Navbar/components/NavbarContainer";
import NavbarLink from "./webflow_modules/Navbar/components/NavbarLink";
import NavbarMenu from "./webflow_modules/Navbar/components/NavbarMenu";
import NavbarWrapper from "./webflow_modules/Navbar/components/NavbarWrapper";
import * as _interactions from "./webflow_modules/interactions";

const _interactionsData = JSON.parse(
  '{"events":{"e-2":{"id":"e-2","name":"","animationType":"custom","eventTypeId":"PAGE_SCROLL","action":{"id":"","actionTypeId":"GENERAL_CONTINUOUS_ACTION","config":{"actionListId":"a-9","affectedElements":{},"duration":0}},"mediaQueries":["main"],"target":{"id":"wf-page-id","appliesTo":"PAGE","styleBlockIds":[]},"targets":[{"id":"wf-page-id","appliesTo":"PAGE","styleBlockIds":[]}],"config":[{"continuousParameterGroupId":"a-9-p","smoothing":0,"startsEntering":true,"addStartOffset":false,"addOffsetValue":50,"startsExiting":false,"addEndOffset":false,"endOffsetValue":50}],"createdOn":1638199413126},"e-84":{"id":"e-84","name":"","animationType":"preset","eventTypeId":"MOUSE_OVER","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-2","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-85"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"0d4fe189-3c10-266a-8a0e-efe560b98432","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"0d4fe189-3c10-266a-8a0e-efe560b98432","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1639582851165},"e-85":{"id":"e-85","name":"","animationType":"preset","eventTypeId":"MOUSE_OUT","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-3","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-84"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"0d4fe189-3c10-266a-8a0e-efe560b98432","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"0d4fe189-3c10-266a-8a0e-efe560b98432","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1639582851165},"e-86":{"id":"e-86","name":"","animationType":"preset","eventTypeId":"MOUSE_OVER","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-2","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-87"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"626354b41c6e6151d3e0f319|890f0498-2fe6-0068-5fcc-575b90d8ea3f","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"626354b41c6e6151d3e0f319|890f0498-2fe6-0068-5fcc-575b90d8ea3f","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1639583077361},"e-87":{"id":"e-87","name":"","animationType":"preset","eventTypeId":"MOUSE_OUT","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-3","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-86"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"626354b41c6e6151d3e0f319|890f0498-2fe6-0068-5fcc-575b90d8ea3f","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"626354b41c6e6151d3e0f319|890f0498-2fe6-0068-5fcc-575b90d8ea3f","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1639583077361},"e-173":{"id":"e-173","name":"","animationType":"custom","eventTypeId":"PAGE_SCROLL","action":{"id":"","actionTypeId":"GENERAL_CONTINUOUS_ACTION","config":{"actionListId":"a-10","affectedElements":{},"duration":0}},"mediaQueries":["medium","small","tiny"],"target":{"id":"wf-page-id","appliesTo":"PAGE","styleBlockIds":[]},"targets":[{"id":"wf-page-id","appliesTo":"PAGE","styleBlockIds":[]}],"config":[{"continuousParameterGroupId":"a-10-p","smoothing":0,"startsEntering":true,"addStartOffset":false,"addOffsetValue":50,"startsExiting":false,"addEndOffset":false,"endOffsetValue":50}],"createdOn":1640367929020},"e-1045":{"id":"e-1045","name":"","animationType":"preset","eventTypeId":"MOUSE_OVER","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-2","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-1046"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"626354b41c6e61a760e0f33c|002f9acf-de20-8040-30b3-31dac37ae9a5","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"626354b41c6e61a760e0f33c|002f9acf-de20-8040-30b3-31dac37ae9a5","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1642410499885},"e-1046":{"id":"e-1046","name":"","animationType":"preset","eventTypeId":"MOUSE_OUT","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-3","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-1045"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"626354b41c6e61a760e0f33c|002f9acf-de20-8040-30b3-31dac37ae9a5","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"626354b41c6e61a760e0f33c|002f9acf-de20-8040-30b3-31dac37ae9a5","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1642410499885},"e-1113":{"id":"e-1113","name":"","animationType":"preset","eventTypeId":"MOUSE_OVER","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-2","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-1114"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"626354b41c6e61a760e0f33c|21a8641b-4477-357f-3149-d1de63476329","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"626354b41c6e61a760e0f33c|21a8641b-4477-357f-3149-d1de63476329","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1642434468262},"e-1114":{"id":"e-1114","name":"","animationType":"preset","eventTypeId":"MOUSE_OUT","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-3","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-1113"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"626354b41c6e61a760e0f33c|21a8641b-4477-357f-3149-d1de63476329","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"626354b41c6e61a760e0f33c|21a8641b-4477-357f-3149-d1de63476329","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1642434468262},"e-1219":{"id":"e-1219","name":"","animationType":"preset","eventTypeId":"MOUSE_OVER","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-2","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-1220"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"4d6336c1-4f00-d22c-2247-21756e2abd99","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"4d6336c1-4f00-d22c-2247-21756e2abd99","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1649667669326},"e-1220":{"id":"e-1220","name":"","animationType":"preset","eventTypeId":"MOUSE_OUT","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-3","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-1219"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"4d6336c1-4f00-d22c-2247-21756e2abd99","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"4d6336c1-4f00-d22c-2247-21756e2abd99","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1649667669326},"e-1483":{"id":"e-1483","name":"","animationType":"preset","eventTypeId":"MOUSE_OVER","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-25","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-1484"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"78baf1e2-4f76-e4fc-315d-9f105f9e8224","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"78baf1e2-4f76-e4fc-315d-9f105f9e8224","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1705728138851},"e-1484":{"id":"e-1484","name":"","animationType":"preset","eventTypeId":"MOUSE_OUT","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-26","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-1483"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"78baf1e2-4f76-e4fc-315d-9f105f9e8224","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"78baf1e2-4f76-e4fc-315d-9f105f9e8224","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1705728138851}},"actionLists":{"a-9":{"id":"a-9","title":"Main Navigation Animation","continuousParameterGroups":[{"id":"a-9-p","type":"SCROLL_PROGRESS","parameterLabel":"Scroll","continuousActionGroups":[{"keyframe":1.99,"actionItems":[{"id":"a-9-n-4","actionTypeId":"STYLE_TEXT_COLOR","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".navigation-link","selectorGuids":["8251b6e8-e0a0-61d6-dae8-b98aa47b438c"]},"globalSwatchId":"46d38b0f","rValue":255,"bValue":255,"gValue":255,"aValue":1}},{"id":"a-9-n-9","actionTypeId":"STYLE_TEXT_COLOR","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".menu-item-toggle","selectorGuids":["98fc0db6-4851-513f-7cd7-86f1bf42d9b3"]},"globalSwatchId":"46d38b0f","rValue":255,"bValue":255,"gValue":255,"aValue":1}},{"id":"a-9-n-12","actionTypeId":"STYLE_OPACITY","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".brand-logo-brown","selectorGuids":["da205c49-e398-4d29-27dc-9ef8c3d1df3e"]},"value":0,"unit":""}},{"id":"a-9-n-13","actionTypeId":"STYLE_OPACITY","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".brand-logo-white","selectorGuids":["1d78297c-a6cf-7c9a-866d-8ad1b75a3fe9"]},"value":1,"unit":""}},{"id":"a-9-n-15","actionTypeId":"STYLE_BORDER","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".cart-button-light","selectorGuids":["1bb113f5-6189-7fc9-e71f-89689c72091c"]},"globalSwatchId":"","rValue":255,"bValue":255,"gValue":255,"aValue":0.4}},{"id":"a-9-n-17","actionTypeId":"STYLE_TEXT_COLOR","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".cart-button-light","selectorGuids":["1bb113f5-6189-7fc9-e71f-89689c72091c"]},"globalSwatchId":"46d38b0f","rValue":255,"bValue":255,"gValue":255,"aValue":1}},{"id":"a-9-n-19","actionTypeId":"STYLE_TEXT_COLOR","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".cart-quantity","selectorGuids":["737bc9bc-8398-0451-d7f6-edcd8ca70418"]},"globalSwatchId":"46d38b0f","rValue":255,"bValue":255,"gValue":255,"aValue":1}},{"id":"a-9-n-23","actionTypeId":"STYLE_TEXT_COLOR","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".book-now-button.book-now-button-menu","selectorGuids":["30f5046d-7134-9761-58fa-cec209e5c6ed","40bb9714-f7c2-bb12-2a08-7d35d838631b"]},"globalSwatchId":"46d38b0f","rValue":255,"bValue":255,"gValue":255,"aValue":1}},{"id":"a-9-n-25","actionTypeId":"STYLE_BORDER","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".book-now-button.book-now-button-menu","selectorGuids":["30f5046d-7134-9761-58fa-cec209e5c6ed","40bb9714-f7c2-bb12-2a08-7d35d838631b"]},"globalSwatchId":"","rValue":255,"bValue":255,"gValue":255,"aValue":0.4}},{"id":"a-9-n-27","actionTypeId":"STYLE_BACKGROUND_COLOR","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".main-navigation-menu","selectorGuids":["3e9acc6a-b079-3f45-c0a6-6a5cd2a13206"]},"globalSwatchId":"","rValue":0,"bValue":0,"gValue":0,"aValue":0}}]},{"keyframe":2,"actionItems":[{"id":"a-9-n-3","actionTypeId":"STYLE_TEXT_COLOR","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".navigation-link","selectorGuids":["8251b6e8-e0a0-61d6-dae8-b98aa47b438c"]},"globalSwatchId":"2b8fcade","rValue":0,"bValue":0,"gValue":0,"aValue":1}},{"id":"a-9-n-10","actionTypeId":"STYLE_TEXT_COLOR","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".menu-item-toggle","selectorGuids":["98fc0db6-4851-513f-7cd7-86f1bf42d9b3"]},"globalSwatchId":"2b8fcade","rValue":0,"bValue":0,"gValue":0,"aValue":1}},{"id":"a-9-n-11","actionTypeId":"STYLE_OPACITY","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".brand-logo-brown","selectorGuids":["da205c49-e398-4d29-27dc-9ef8c3d1df3e"]},"value":1,"unit":""}},{"id":"a-9-n-14","actionTypeId":"STYLE_OPACITY","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".brand-logo-white","selectorGuids":["1d78297c-a6cf-7c9a-866d-8ad1b75a3fe9"]},"value":0,"unit":""}},{"id":"a-9-n-16","actionTypeId":"STYLE_BORDER","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".cart-button-light","selectorGuids":["1bb113f5-6189-7fc9-e71f-89689c72091c"]},"globalSwatchId":"","rValue":0,"bValue":0,"gValue":0,"aValue":0.1}},{"id":"a-9-n-18","actionTypeId":"STYLE_TEXT_COLOR","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".cart-button-light","selectorGuids":["1bb113f5-6189-7fc9-e71f-89689c72091c"]},"globalSwatchId":"2b8fcade","rValue":0,"bValue":0,"gValue":0,"aValue":1}},{"id":"a-9-n-20","actionTypeId":"STYLE_TEXT_COLOR","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".cart-quantity","selectorGuids":["737bc9bc-8398-0451-d7f6-edcd8ca70418"]},"globalSwatchId":"2b8fcade","rValue":0,"bValue":0,"gValue":0,"aValue":1}},{"id":"a-9-n-24","actionTypeId":"STYLE_TEXT_COLOR","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".book-now-button.book-now-button-menu","selectorGuids":["30f5046d-7134-9761-58fa-cec209e5c6ed","40bb9714-f7c2-bb12-2a08-7d35d838631b"]},"globalSwatchId":"2b8fcade","rValue":0,"bValue":0,"gValue":0,"aValue":1}},{"id":"a-9-n-26","actionTypeId":"STYLE_BORDER","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".book-now-button.book-now-button-menu","selectorGuids":["30f5046d-7134-9761-58fa-cec209e5c6ed","40bb9714-f7c2-bb12-2a08-7d35d838631b"]},"globalSwatchId":"","rValue":0,"bValue":0,"gValue":0,"aValue":0.1}},{"id":"a-9-n-28","actionTypeId":"STYLE_BACKGROUND_COLOR","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".main-navigation-menu","selectorGuids":["3e9acc6a-b079-3f45-c0a6-6a5cd2a13206"]},"globalSwatchId":"46d38b0f","rValue":255,"bValue":255,"gValue":255,"aValue":1}}]}]}],"createdOn":1639134608177},"a-10":{"id":"a-10","title":"Navigation Mobile","continuousParameterGroups":[{"id":"a-10-p","type":"SCROLL_PROGRESS","parameterLabel":"Scroll","continuousActionGroups":[{"keyframe":1.9,"actionItems":[{"id":"a-10-n-4","actionTypeId":"STYLE_TEXT_COLOR","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".cart-button-light","selectorGuids":["1bb113f5-6189-7fc9-e71f-89689c72091c"]},"globalSwatchId":"46d38b0f","rValue":255,"bValue":255,"gValue":255,"aValue":1}},{"id":"a-10-n-6","actionTypeId":"STYLE_BORDER","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".cart-button-light","selectorGuids":["1bb113f5-6189-7fc9-e71f-89689c72091c"]},"globalSwatchId":"46d38b0f","rValue":255,"bValue":255,"gValue":255,"aValue":1}},{"id":"a-10-n-8","actionTypeId":"STYLE_TEXT_COLOR","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".cart-quantity","selectorGuids":["737bc9bc-8398-0451-d7f6-edcd8ca70418"]},"globalSwatchId":"46d38b0f","rValue":255,"bValue":255,"gValue":255,"aValue":1}},{"id":"a-10-n-10","actionTypeId":"STYLE_BACKGROUND_COLOR","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".menu-container","selectorGuids":["66fbf0f3-5234-17c6-6941-c8a7843a956a"]},"globalSwatchId":"","rValue":0,"bValue":0,"gValue":0,"aValue":0}},{"id":"a-10-n-13","actionTypeId":"STYLE_TEXT_COLOR","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".menu-burger-button","selectorGuids":["bfe6482c-1cc8-08f8-92c8-ae598767cbad"]},"globalSwatchId":"46d38b0f","rValue":255,"bValue":255,"gValue":255,"aValue":1}}]},{"keyframe":2,"actionItems":[{"id":"a-10-n-5","actionTypeId":"STYLE_TEXT_COLOR","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".cart-button-light","selectorGuids":["1bb113f5-6189-7fc9-e71f-89689c72091c"]},"globalSwatchId":"2b8fcade","rValue":0,"bValue":0,"gValue":0,"aValue":1}},{"id":"a-10-n-7","actionTypeId":"STYLE_BORDER","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".cart-button-light","selectorGuids":["1bb113f5-6189-7fc9-e71f-89689c72091c"]},"globalSwatchId":"","rValue":0,"bValue":0,"gValue":0,"aValue":0.4}},{"id":"a-10-n-9","actionTypeId":"STYLE_TEXT_COLOR","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".cart-quantity","selectorGuids":["737bc9bc-8398-0451-d7f6-edcd8ca70418"]},"globalSwatchId":"2b8fcade","rValue":0,"bValue":0,"gValue":0,"aValue":1}},{"id":"a-10-n-11","actionTypeId":"STYLE_BACKGROUND_COLOR","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".menu-container","selectorGuids":["66fbf0f3-5234-17c6-6941-c8a7843a956a"]},"globalSwatchId":"46d38b0f","rValue":255,"bValue":255,"gValue":255,"aValue":1}},{"id":"a-10-n-12","actionTypeId":"STYLE_TEXT_COLOR","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".menu-burger-button","selectorGuids":["bfe6482c-1cc8-08f8-92c8-ae598767cbad"]},"globalSwatchId":"2b8fcade","rValue":0,"bValue":0,"gValue":0,"aValue":1}}]}]}],"createdOn":1639385050690},"a-2":{"id":"a-2","title":"Button Mouseover","actionItemGroups":[{"actionItems":[{"id":"a-2-n","actionTypeId":"STYLE_SIZE","config":{"delay":0,"easing":"","duration":300,"target":{"useEventTarget":"CHILDREN","selector":".buy-theme-button-background","selectorGuids":["344c7a66-9bc7-0f6a-8624-3e30fc3636b8"]},"widthValue":100,"widthUnit":"%","heightUnit":"PX","locked":false}}]}],"useFirstGroupAsInitialState":false,"createdOn":1638271961477},"a-3":{"id":"a-3","title":"Button Mouseout","actionItemGroups":[{"actionItems":[{"id":"a-3-n","actionTypeId":"STYLE_SIZE","config":{"delay":0,"easing":"","duration":300,"target":{"useEventTarget":"CHILDREN","selector":".buy-theme-button-background","selectorGuids":["344c7a66-9bc7-0f6a-8624-3e30fc3636b8"]},"widthValue":0,"widthUnit":"%","heightUnit":"PX","locked":false}}]}],"useFirstGroupAsInitialState":false,"createdOn":1638272011630},"a-25":{"id":"a-25","title":"Button Mouseover 2","actionItemGroups":[{"actionItems":[{"id":"a-25-n","actionTypeId":"STYLE_SIZE","config":{"delay":0,"easing":"","duration":300,"target":{"useEventTarget":"CHILDREN","selector":".buy-theme-button-background","selectorGuids":["344c7a66-9bc7-0f6a-8624-3e30fc3636b8"]},"widthValue":100,"widthUnit":"%","heightUnit":"PX","locked":false}}]}],"useFirstGroupAsInitialState":false,"createdOn":1638271961477},"a-26":{"id":"a-26","title":"Button Mouseout 2","actionItemGroups":[{"actionItems":[{"id":"a-26-n","actionTypeId":"STYLE_SIZE","config":{"delay":0,"easing":"","duration":300,"target":{"useEventTarget":"CHILDREN","selector":".buy-theme-button-background","selectorGuids":["344c7a66-9bc7-0f6a-8624-3e30fc3636b8"]},"widthValue":0,"widthUnit":"%","heightUnit":"PX","locked":false}}]}],"useFirstGroupAsInitialState":false,"createdOn":1638272011630}},"site":{"mediaQueries":[{"key":"main","min":992,"max":10000},{"key":"medium","min":768,"max":991},{"key":"small","min":480,"max":767},{"key":"tiny","min":0,"max":479}]}}'
);

export function MainNavigation({
  bookNowButtonLink = {
    href: "https://iriswellness.center/template/appointment",
  },

  menuTitlesText = "SPECIALS",

  navigationLinkLink = {
    href: "https://iriswellness.center/blog",
  },

  navigationLinkLink2 = {
    href: "https://iriswellness.center/template/shop",
  },

  navigationLinkLink3 = {
    href: "#",
  },

  navigationLinkLink4 = {
    href: "#",
  },

  navigationLinkLink5 = {
    href: "https://iriswellness.center#7e83bdeb-c3fa-40b8-e7bb-8280e3676bed",
  },

  navigationLinkText = "Shop",
  navigationLinkText2 = "FAQ",
  textSpanVisibility = true,
}) {
  _interactions.useInteractions(_interactionsData);

  return (
    <div
      className={DEVLINK_SCOPE_CLASS}
      style={{
        display: "contents",
      }}
    >
      <NavbarWrapper
        className={"main-navigation-menu"}
        config={{
          animation: "default",
          collapse: "medium",
          docHeight: false,
          duration: 400,
          easing: "ease",
          easing2: "ease",
          noScroll: false,
        }}
        tag={"div"}
      >
        <NavbarContainer className={"menu-container"} tag={"div"}>
          <Block className={"navigation-content"} tag={"div"}>
            <Block className={"brand-container"} tag={"div"}>
              <NavbarBrand
                className={"brand secondary-navigation-brand"}
                options={{
                  href: "https://iriswellness.center/",
                }}
              >
                <Block className={"brand-logo"} tag={"div"}>
                  <Image
                    alt={"Iris Wellness Center logo"}
                    className={"brand-logo-white"}
                    height={"53"}
                    loading={"lazy"}
                    src={
                      "https://cdn.prod.website-files.com/626354b31c6e615264e0f2b8/62675413a60c1b02dfec373c_Iris%20wellness%20-%20black%20background.png"
                    }
                    width={"87"}
                  />
                </Block>
              </NavbarBrand>
            </Block>
            <NavbarButton className={"menu-burger-button"} tag={"div"}>
              <Icon
                className={"menu-burger-button"}
                widget={{
                  type: "icon",
                  icon: "nav-menu",
                }}
              />
            </NavbarButton>
            <Block
              className={"brand-container brand-on-tablen-mobile"}
              tag={"div"}
            >
              <NavbarBrand
                className={"brand secondary-navigation-brand"}
                options={{
                  href: "https://iriswellness.center/",
                }}
              >
                <Block className={"brand-logo"} tag={"div"}>
                  <Image
                    alt={"Iris Wellness Center logo"}
                    className={"brand-logo-white"}
                    height={"53"}
                    loading={"lazy"}
                    src={
                      "https://cdn.prod.website-files.com/626354b31c6e615264e0f2b8/62675413a60c1b02dfec373c_Iris%20wellness%20-%20black%20background.png"
                    }
                    width={"87"}
                  />
                  <Image
                    alt={"Iris Wellness Center logo"}
                    className={"brand-logo-brown"}
                    height={"auto"}
                    loading={"lazy"}
                    src={
                      "https://cdn.prod.website-files.com/626354b31c6e615264e0f2b8/62675413a60c1b02dfec373c_Iris%20wellness%20-%20black%20background.png"
                    }
                    width={"87"}
                  />
                </Block>
              </NavbarBrand>
            </Block>
            <Block className={"navigation-menu-button-content"} tag={"div"}>
              <Block
                className={"navigation-menu navigation-menu-content"}
                tag={"div"}
              >
                <Block className={"navbar-bottom-content"} tag={"div"}>
                  <Link
                    block={"inline"}
                    button={false}
                    className={"logo-brown-link navbar-bottom-link"}
                    options={{
                      href: "https://iriswellness.center/",
                    }}
                  >
                    <Image
                      alt={"Iris Wellness Center logo"}
                      className={"rela-logo-brown"}
                      height={"auto"}
                      loading={"lazy"}
                      src={
                        "https://cdn.prod.website-files.com/626354b31c6e615264e0f2b8/62675413a60c1b02dfec373c_Iris%20wellness%20-%20black%20background.png"
                      }
                      width={"auto"}
                    />
                  </Link>
                  <Block className={"navigation-menu"} tag={"div"}>
                    <NavbarMenu
                      className={
                        "navigation-menu-content mobile-menu-navigation"
                      }
                      role={"navigation"}
                      tag={"nav"}
                    >
                      <NavbarLink
                        className={"navigation-link"}
                        options={navigationLinkLink}
                      >
                        {"Home"}
                      </NavbarLink>
                      <NavbarLink
                        className={"navigation-link"}
                        options={navigationLinkLink5}
                      >
                        {"Location"}
                      </NavbarLink>
                      <NavbarLink
                        className={"navigation-link"}
                        options={navigationLinkLink3}
                      >
                        {"BLOG"}
                      </NavbarLink>
                      <NavbarLink
                        className={"navigation-link"}
                        options={navigationLinkLink4}
                      >
                        {navigationLinkText2}
                      </NavbarLink>
                      <Block className={"book-now-button-content"} tag={"div"}>
                        <Link
                          block={""}
                          button={true}
                          className={"book-now-button book-now-small-button"}
                          options={{
                            href: "#",
                          }}
                        >
                          {"BOOK NOW!"}
                        </Link>
                      </Block>
                    </NavbarMenu>
                  </Block>
                  <Link
                    block={""}
                    button={true}
                    className={
                      "book-now-button-dark navigation-bottom-content-button"
                    }
                    options={{
                      href: "#",
                    }}
                  >
                    {"BOOK NOW!"}
                  </Link>
                </Block>
              </Block>
              <Link
                block={""}
                button={true}
                className={
                  "book-now-button-dark navigation-bottom-content-button"
                }
                options={{
                  href: "#",
                }}
              >
                {"BOOK NOW!"}
              </Link>
            </Block>
            <Block className={"navigation-buttons-container"} tag={"div"}>
              <Block
                className={"buy-theme-button-wrapper main-navigation-button"}
                data-w-id={"4d6336c1-4f00-d22c-2247-21756e2abd99"}
                tag={"div"}
              >
                <Link
                  block={""}
                  button={true}
                  className={"book-now-button book-now-button-menu"}
                  options={bookNowButtonLink}
                >
                  {"BOOK NOW!"}
                </Link>
                <Block className={"buy-theme-button-background"} tag={"div"} />
              </Block>
            </Block>
          </Block>
        </NavbarContainer>
      </NavbarWrapper>
    </div>
  );
}
