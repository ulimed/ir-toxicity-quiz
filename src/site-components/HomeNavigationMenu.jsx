"use client";
import React from "react";
import { DEVLINK_SCOPE_CLASS } from "./devlinkScope";
import Block from "./webflow_modules/Basic/components/Block";
import CodeBlock from "./webflow_modules/Basic/components/CodeBlock";
import DropdownLink from "./webflow_modules/Dropdown/components/DropdownLink";
import DropdownList from "./webflow_modules/Dropdown/components/DropdownList";
import DropdownToggle from "./webflow_modules/Dropdown/components/DropdownToggle";
import DropdownWrapper from "./webflow_modules/Dropdown/components/DropdownWrapper";
import FormBlockLabel from "./webflow_modules/Form/components/FormBlockLabel";
import Icon from "./webflow_modules/Icon/components/Icon";
import Image from "./webflow_modules/Basic/components/Image";
import Link from "./webflow_modules/Basic/components/Link";
import NavbarBrand from "./webflow_modules/Navbar/components/NavbarBrand";
import NavbarButton from "./webflow_modules/Navbar/components/NavbarButton";
import NavbarContainer from "./webflow_modules/Navbar/components/NavbarContainer";
import NavbarMenu from "./webflow_modules/Navbar/components/NavbarMenu";
import NavbarWrapper from "./webflow_modules/Navbar/components/NavbarWrapper";
import SearchButton from "./webflow_modules/Search/components/SearchButton";
import SearchForm from "./webflow_modules/Search/components/SearchForm";
import SearchInput from "./webflow_modules/Search/components/SearchInput";
import Span from "./webflow_modules/Basic/components/Span";
import * as _interactions from "./webflow_modules/interactions";

const _interactionsData = JSON.parse(
  '{"events":{"e-2":{"id":"e-2","name":"","animationType":"custom","eventTypeId":"PAGE_SCROLL","action":{"id":"","actionTypeId":"GENERAL_CONTINUOUS_ACTION","config":{"actionListId":"a-9","affectedElements":{},"duration":0}},"mediaQueries":["main"],"target":{"id":"wf-page-id","appliesTo":"PAGE","styleBlockIds":[]},"targets":[{"id":"wf-page-id","appliesTo":"PAGE","styleBlockIds":[]}],"config":[{"continuousParameterGroupId":"a-9-p","smoothing":0,"startsEntering":true,"addStartOffset":false,"addOffsetValue":50,"startsExiting":false,"addEndOffset":false,"endOffsetValue":50}],"createdOn":1638199413126},"e-62":{"id":"e-62","name":"","animationType":"custom","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-11","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-63"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"b4528ea7-433a-9461-d623-a0d243c2591d","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"b4528ea7-433a-9461-d623-a0d243c2591d","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1639409700140},"e-64":{"id":"e-64","name":"","animationType":"custom","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-12","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-65"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"b4528ea7-433a-9461-d623-a0d243c25919","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"b4528ea7-433a-9461-d623-a0d243c25919","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1639410058077},"e-66":{"id":"e-66","name":"","animationType":"preset","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-12","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-67"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"626354b41c6e61e7afe0f340|8fed2ee4-2db2-929d-ef23-0ce72f666367","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"626354b41c6e61e7afe0f340|8fed2ee4-2db2-929d-ef23-0ce72f666367","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1639410358460},"e-68":{"id":"e-68","name":"","animationType":"preset","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-11","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-69"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"626354b41c6e61e7afe0f340|4742933f-f9d3-f352-66a2-b5b7b5ef2e39","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"626354b41c6e61e7afe0f340|4742933f-f9d3-f352-66a2-b5b7b5ef2e39","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1639410398554},"e-70":{"id":"e-70","name":"","animationType":"preset","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-11","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-71"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"626354b41c6e6169d4e0f2bb|d46101ad-f9b0-a7ed-50a0-4ae2e89db0b2","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"626354b41c6e6169d4e0f2bb|d46101ad-f9b0-a7ed-50a0-4ae2e89db0b2","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1639413007896},"e-72":{"id":"e-72","name":"","animationType":"custom","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-12","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-73"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"8fed2ee4-2db2-929d-ef23-0ce72f666367","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"8fed2ee4-2db2-929d-ef23-0ce72f666367","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1639475552044},"e-74":{"id":"e-74","name":"","animationType":"custom","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-11","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-75"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"4742933f-f9d3-f352-66a2-b5b7b5ef2e39","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"4742933f-f9d3-f352-66a2-b5b7b5ef2e39","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1639475565852},"e-84":{"id":"e-84","name":"","animationType":"preset","eventTypeId":"MOUSE_OVER","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-2","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-85"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"0d4fe189-3c10-266a-8a0e-efe560b98432","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"0d4fe189-3c10-266a-8a0e-efe560b98432","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1639582851165},"e-85":{"id":"e-85","name":"","animationType":"preset","eventTypeId":"MOUSE_OUT","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-3","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-84"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"0d4fe189-3c10-266a-8a0e-efe560b98432","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"0d4fe189-3c10-266a-8a0e-efe560b98432","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1639582851165},"e-86":{"id":"e-86","name":"","animationType":"preset","eventTypeId":"MOUSE_OVER","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-2","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-87"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"626354b41c6e6151d3e0f319|890f0498-2fe6-0068-5fcc-575b90d8ea3f","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"626354b41c6e6151d3e0f319|890f0498-2fe6-0068-5fcc-575b90d8ea3f","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1639583077361},"e-87":{"id":"e-87","name":"","animationType":"preset","eventTypeId":"MOUSE_OUT","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-3","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-86"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"626354b41c6e6151d3e0f319|890f0498-2fe6-0068-5fcc-575b90d8ea3f","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"626354b41c6e6151d3e0f319|890f0498-2fe6-0068-5fcc-575b90d8ea3f","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1639583077361},"e-132":{"id":"e-132","name":"","animationType":"custom","eventTypeId":"DROPDOWN_OPEN","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-15","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-133"}},"mediaQueries":["medium","small","tiny"],"target":{"id":"83686f97-feca-7efe-e142-8bc3d439f233","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"83686f97-feca-7efe-e142-8bc3d439f233","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1639657461579},"e-133":{"id":"e-133","name":"","animationType":"custom","eventTypeId":"DROPDOWN_CLOSE","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-16","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-132"}},"mediaQueries":["medium","small","tiny"],"target":{"id":"83686f97-feca-7efe-e142-8bc3d439f233","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"83686f97-feca-7efe-e142-8bc3d439f233","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1639657461586},"e-134":{"id":"e-134","name":"","animationType":"custom","eventTypeId":"DROPDOWN_OPEN","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-15","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-135"}},"mediaQueries":["medium","small","tiny"],"target":{"id":"b4528ea7-433a-9461-d623-a0d243c25934","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"b4528ea7-433a-9461-d623-a0d243c25934","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1639657474312},"e-135":{"id":"e-135","name":"","animationType":"custom","eventTypeId":"DROPDOWN_CLOSE","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-16","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-134"}},"mediaQueries":["medium","small","tiny"],"target":{"id":"b4528ea7-433a-9461-d623-a0d243c25934","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"b4528ea7-433a-9461-d623-a0d243c25934","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1639657474322},"e-136":{"id":"e-136","name":"","animationType":"custom","eventTypeId":"DROPDOWN_OPEN","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-15","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-137"}},"mediaQueries":["medium","small","tiny"],"target":{"id":"11c8f294-e266-0b81-f828-f0051d5ecceb","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"11c8f294-e266-0b81-f828-f0051d5ecceb","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1639657489802},"e-137":{"id":"e-137","name":"","animationType":"custom","eventTypeId":"DROPDOWN_CLOSE","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-16","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-136"}},"mediaQueries":["medium","small","tiny"],"target":{"id":"11c8f294-e266-0b81-f828-f0051d5ecceb","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"11c8f294-e266-0b81-f828-f0051d5ecceb","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1639657489807},"e-181":{"id":"e-181","name":"","animationType":"custom","eventTypeId":"DROPDOWN_OPEN","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-15","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-182"}},"mediaQueries":["medium","small","tiny"],"target":{"id":"c81a15b3-1ba9-df93-c431-e228d10c7fb0","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"c81a15b3-1ba9-df93-c431-e228d10c7fb0","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1640369685433},"e-182":{"id":"e-182","name":"","animationType":"custom","eventTypeId":"DROPDOWN_CLOSE","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-16","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-181"}},"mediaQueries":["medium","small","tiny"],"target":{"id":"c81a15b3-1ba9-df93-c431-e228d10c7fb0","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"c81a15b3-1ba9-df93-c431-e228d10c7fb0","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1640369685438},"e-423":{"id":"e-423","name":"","animationType":"preset","eventTypeId":"SCROLL_INTO_VIEW","action":{"id":"","actionTypeId":"SLIDE_EFFECT","instant":false,"config":{"actionListId":"slideInBottom","autoStopEventId":"e-424"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"b4528ea7-433a-9461-d623-a0d243c25928","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"b4528ea7-433a-9461-d623-a0d243c25928","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":100,"direction":"BOTTOM","effectIn":true},"createdOn":1640685554761},"e-1043":{"id":"e-1043","name":"","animationType":"custom","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-11","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-1044"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"caecf27d-098f-4084-f8ab-a12eca8271ff","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"caecf27d-098f-4084-f8ab-a12eca8271ff","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1641299495678},"e-1045":{"id":"e-1045","name":"","animationType":"preset","eventTypeId":"MOUSE_OVER","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-2","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-1046"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"626354b41c6e61a760e0f33c|002f9acf-de20-8040-30b3-31dac37ae9a5","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"626354b41c6e61a760e0f33c|002f9acf-de20-8040-30b3-31dac37ae9a5","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1642410499885},"e-1046":{"id":"e-1046","name":"","animationType":"preset","eventTypeId":"MOUSE_OUT","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-3","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-1045"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"626354b41c6e61a760e0f33c|002f9acf-de20-8040-30b3-31dac37ae9a5","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"626354b41c6e61a760e0f33c|002f9acf-de20-8040-30b3-31dac37ae9a5","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1642410499885},"e-1113":{"id":"e-1113","name":"","animationType":"preset","eventTypeId":"MOUSE_OVER","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-2","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-1114"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"626354b41c6e61a760e0f33c|21a8641b-4477-357f-3149-d1de63476329","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"626354b41c6e61a760e0f33c|21a8641b-4477-357f-3149-d1de63476329","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1642434468262},"e-1114":{"id":"e-1114","name":"","animationType":"preset","eventTypeId":"MOUSE_OUT","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-3","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-1113"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"626354b41c6e61a760e0f33c|21a8641b-4477-357f-3149-d1de63476329","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"626354b41c6e61a760e0f33c|21a8641b-4477-357f-3149-d1de63476329","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1642434468262},"e-1219":{"id":"e-1219","name":"","animationType":"preset","eventTypeId":"MOUSE_OVER","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-2","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-1220"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"4d6336c1-4f00-d22c-2247-21756e2abd99","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"4d6336c1-4f00-d22c-2247-21756e2abd99","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1649667669326},"e-1220":{"id":"e-1220","name":"","animationType":"preset","eventTypeId":"MOUSE_OUT","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-3","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-1219"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"4d6336c1-4f00-d22c-2247-21756e2abd99","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"4d6336c1-4f00-d22c-2247-21756e2abd99","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1649667669326},"e-1483":{"id":"e-1483","name":"","animationType":"preset","eventTypeId":"MOUSE_OVER","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-25","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-1484"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"78baf1e2-4f76-e4fc-315d-9f105f9e8224","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"78baf1e2-4f76-e4fc-315d-9f105f9e8224","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1705728138851},"e-1484":{"id":"e-1484","name":"","animationType":"preset","eventTypeId":"MOUSE_OUT","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-26","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-1483"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"78baf1e2-4f76-e4fc-315d-9f105f9e8224","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"78baf1e2-4f76-e4fc-315d-9f105f9e8224","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1705728138851},"e-1818":{"id":"e-1818","name":"","animationType":"preset","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-12","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-1819"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"68d6e4caf09431036626fcb1|8fed2ee4-2db2-929d-ef23-0ce72f666367","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"68d6e4caf09431036626fcb1|8fed2ee4-2db2-929d-ef23-0ce72f666367","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1758913738904},"e-1820":{"id":"e-1820","name":"","animationType":"preset","eventTypeId":"MOUSE_CLICK","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-11","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-1821"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"68d6e4caf09431036626fcb1|4742933f-f9d3-f352-66a2-b5b7b5ef2e39","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"68d6e4caf09431036626fcb1|4742933f-f9d3-f352-66a2-b5b7b5ef2e39","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1758913738904}},"actionLists":{"a-9":{"id":"a-9","title":"Main Navigation Animation","continuousParameterGroups":[{"id":"a-9-p","type":"SCROLL_PROGRESS","parameterLabel":"Scroll","continuousActionGroups":[{"keyframe":1.99,"actionItems":[{"id":"a-9-n-4","actionTypeId":"STYLE_TEXT_COLOR","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".navigation-link","selectorGuids":["8251b6e8-e0a0-61d6-dae8-b98aa47b438c"]},"globalSwatchId":"46d38b0f","rValue":255,"bValue":255,"gValue":255,"aValue":1}},{"id":"a-9-n-9","actionTypeId":"STYLE_TEXT_COLOR","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".menu-item-toggle","selectorGuids":["98fc0db6-4851-513f-7cd7-86f1bf42d9b3"]},"globalSwatchId":"46d38b0f","rValue":255,"bValue":255,"gValue":255,"aValue":1}},{"id":"a-9-n-12","actionTypeId":"STYLE_OPACITY","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".brand-logo-brown","selectorGuids":["da205c49-e398-4d29-27dc-9ef8c3d1df3e"]},"value":0,"unit":""}},{"id":"a-9-n-13","actionTypeId":"STYLE_OPACITY","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".brand-logo-white","selectorGuids":["1d78297c-a6cf-7c9a-866d-8ad1b75a3fe9"]},"value":1,"unit":""}},{"id":"a-9-n-15","actionTypeId":"STYLE_BORDER","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".cart-button-light","selectorGuids":["1bb113f5-6189-7fc9-e71f-89689c72091c"]},"globalSwatchId":"","rValue":255,"bValue":255,"gValue":255,"aValue":0.4}},{"id":"a-9-n-17","actionTypeId":"STYLE_TEXT_COLOR","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".cart-button-light","selectorGuids":["1bb113f5-6189-7fc9-e71f-89689c72091c"]},"globalSwatchId":"46d38b0f","rValue":255,"bValue":255,"gValue":255,"aValue":1}},{"id":"a-9-n-19","actionTypeId":"STYLE_TEXT_COLOR","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".cart-quantity","selectorGuids":["737bc9bc-8398-0451-d7f6-edcd8ca70418"]},"globalSwatchId":"46d38b0f","rValue":255,"bValue":255,"gValue":255,"aValue":1}},{"id":"a-9-n-23","actionTypeId":"STYLE_TEXT_COLOR","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".book-now-button.book-now-button-menu","selectorGuids":["30f5046d-7134-9761-58fa-cec209e5c6ed","40bb9714-f7c2-bb12-2a08-7d35d838631b"]},"globalSwatchId":"46d38b0f","rValue":255,"bValue":255,"gValue":255,"aValue":1}},{"id":"a-9-n-25","actionTypeId":"STYLE_BORDER","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".book-now-button.book-now-button-menu","selectorGuids":["30f5046d-7134-9761-58fa-cec209e5c6ed","40bb9714-f7c2-bb12-2a08-7d35d838631b"]},"globalSwatchId":"","rValue":255,"bValue":255,"gValue":255,"aValue":0.4}},{"id":"a-9-n-27","actionTypeId":"STYLE_BACKGROUND_COLOR","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".main-navigation-menu","selectorGuids":["3e9acc6a-b079-3f45-c0a6-6a5cd2a13206"]},"globalSwatchId":"","rValue":0,"bValue":0,"gValue":0,"aValue":0}}]},{"keyframe":2,"actionItems":[{"id":"a-9-n-3","actionTypeId":"STYLE_TEXT_COLOR","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".navigation-link","selectorGuids":["8251b6e8-e0a0-61d6-dae8-b98aa47b438c"]},"globalSwatchId":"2b8fcade","rValue":0,"bValue":0,"gValue":0,"aValue":1}},{"id":"a-9-n-10","actionTypeId":"STYLE_TEXT_COLOR","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".menu-item-toggle","selectorGuids":["98fc0db6-4851-513f-7cd7-86f1bf42d9b3"]},"globalSwatchId":"2b8fcade","rValue":0,"bValue":0,"gValue":0,"aValue":1}},{"id":"a-9-n-11","actionTypeId":"STYLE_OPACITY","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".brand-logo-brown","selectorGuids":["da205c49-e398-4d29-27dc-9ef8c3d1df3e"]},"value":1,"unit":""}},{"id":"a-9-n-14","actionTypeId":"STYLE_OPACITY","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".brand-logo-white","selectorGuids":["1d78297c-a6cf-7c9a-866d-8ad1b75a3fe9"]},"value":0,"unit":""}},{"id":"a-9-n-16","actionTypeId":"STYLE_BORDER","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".cart-button-light","selectorGuids":["1bb113f5-6189-7fc9-e71f-89689c72091c"]},"globalSwatchId":"","rValue":0,"bValue":0,"gValue":0,"aValue":0.1}},{"id":"a-9-n-18","actionTypeId":"STYLE_TEXT_COLOR","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".cart-button-light","selectorGuids":["1bb113f5-6189-7fc9-e71f-89689c72091c"]},"globalSwatchId":"2b8fcade","rValue":0,"bValue":0,"gValue":0,"aValue":1}},{"id":"a-9-n-20","actionTypeId":"STYLE_TEXT_COLOR","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".cart-quantity","selectorGuids":["737bc9bc-8398-0451-d7f6-edcd8ca70418"]},"globalSwatchId":"2b8fcade","rValue":0,"bValue":0,"gValue":0,"aValue":1}},{"id":"a-9-n-24","actionTypeId":"STYLE_TEXT_COLOR","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".book-now-button.book-now-button-menu","selectorGuids":["30f5046d-7134-9761-58fa-cec209e5c6ed","40bb9714-f7c2-bb12-2a08-7d35d838631b"]},"globalSwatchId":"2b8fcade","rValue":0,"bValue":0,"gValue":0,"aValue":1}},{"id":"a-9-n-26","actionTypeId":"STYLE_BORDER","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".book-now-button.book-now-button-menu","selectorGuids":["30f5046d-7134-9761-58fa-cec209e5c6ed","40bb9714-f7c2-bb12-2a08-7d35d838631b"]},"globalSwatchId":"","rValue":0,"bValue":0,"gValue":0,"aValue":0.1}},{"id":"a-9-n-28","actionTypeId":"STYLE_BACKGROUND_COLOR","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".main-navigation-menu","selectorGuids":["3e9acc6a-b079-3f45-c0a6-6a5cd2a13206"]},"globalSwatchId":"46d38b0f","rValue":255,"bValue":255,"gValue":255,"aValue":1}}]}]}],"createdOn":1639134608177},"a-11":{"id":"a-11","title":"Open Search Block","actionItemGroups":[{"actionItems":[{"id":"a-11-n","actionTypeId":"GENERAL_DISPLAY","config":{"delay":0,"easing":"","duration":0,"target":{"selector":".search-content","selectorGuids":["8537eb3d-0b7c-66f2-9bc0-eb63276b9078"]},"value":"flex"}}]}],"useFirstGroupAsInitialState":false,"createdOn":1639409664654},"a-12":{"id":"a-12","title":"Closed Search Block","actionItemGroups":[{"actionItems":[{"id":"a-12-n","actionTypeId":"GENERAL_DISPLAY","config":{"delay":0,"easing":"","duration":0,"target":{"useEventTarget":"PARENT","selector":".search-content","selectorGuids":["8537eb3d-0b7c-66f2-9bc0-eb63276b9078"]},"value":"none"}}]}],"useFirstGroupAsInitialState":false,"createdOn":1639409931972},"a-2":{"id":"a-2","title":"Button Mouseover","actionItemGroups":[{"actionItems":[{"id":"a-2-n","actionTypeId":"STYLE_SIZE","config":{"delay":0,"easing":"","duration":300,"target":{"useEventTarget":"CHILDREN","selector":".buy-theme-button-background","selectorGuids":["344c7a66-9bc7-0f6a-8624-3e30fc3636b8"]},"widthValue":100,"widthUnit":"%","heightUnit":"PX","locked":false}}]}],"useFirstGroupAsInitialState":false,"createdOn":1638271961477},"a-3":{"id":"a-3","title":"Button Mouseout","actionItemGroups":[{"actionItems":[{"id":"a-3-n","actionTypeId":"STYLE_SIZE","config":{"delay":0,"easing":"","duration":300,"target":{"useEventTarget":"CHILDREN","selector":".buy-theme-button-background","selectorGuids":["344c7a66-9bc7-0f6a-8624-3e30fc3636b8"]},"widthValue":0,"widthUnit":"%","heightUnit":"PX","locked":false}}]}],"useFirstGroupAsInitialState":false,"createdOn":1638272011630},"a-15":{"id":"a-15","title":"Dropdown Menu Open","actionItemGroups":[{"actionItems":[{"id":"a-15-n","actionTypeId":"STYLE_SIZE","config":{"delay":0,"easing":"","duration":500,"target":{"useEventTarget":"CHILDREN","selector":".menu-dropdown-list","selectorGuids":["f1d30522-6d23-0bb8-cbca-3a0e4334b4e3"]},"heightValue":0,"widthUnit":"PX","heightUnit":"px","locked":false}}]},{"actionItems":[{"id":"a-15-n-2","actionTypeId":"STYLE_SIZE","config":{"delay":0,"easing":"","duration":500,"target":{"useEventTarget":"CHILDREN","selector":".menu-dropdown-list","selectorGuids":["f1d30522-6d23-0bb8-cbca-3a0e4334b4e3"]},"widthUnit":"PX","heightUnit":"AUTO","locked":false}}]}],"useFirstGroupAsInitialState":true,"createdOn":1639655145444},"a-16":{"id":"a-16","title":"Dropdown Menu Close","actionItemGroups":[{"actionItems":[{"id":"a-16-n","actionTypeId":"STYLE_SIZE","config":{"delay":0,"easing":"","duration":500,"target":{"useEventTarget":"CHILDREN","selector":".menu-dropdown-list","selectorGuids":["f1d30522-6d23-0bb8-cbca-3a0e4334b4e3"]},"heightValue":0,"widthUnit":"PX","heightUnit":"px","locked":false}}]}],"useFirstGroupAsInitialState":false,"createdOn":1639655204795},"a-25":{"id":"a-25","title":"Button Mouseover 2","actionItemGroups":[{"actionItems":[{"id":"a-25-n","actionTypeId":"STYLE_SIZE","config":{"delay":0,"easing":"","duration":300,"target":{"useEventTarget":"CHILDREN","selector":".buy-theme-button-background","selectorGuids":["344c7a66-9bc7-0f6a-8624-3e30fc3636b8"]},"widthValue":100,"widthUnit":"%","heightUnit":"PX","locked":false}}]}],"useFirstGroupAsInitialState":false,"createdOn":1638271961477},"a-26":{"id":"a-26","title":"Button Mouseout 2","actionItemGroups":[{"actionItems":[{"id":"a-26-n","actionTypeId":"STYLE_SIZE","config":{"delay":0,"easing":"","duration":300,"target":{"useEventTarget":"CHILDREN","selector":".buy-theme-button-background","selectorGuids":["344c7a66-9bc7-0f6a-8624-3e30fc3636b8"]},"widthValue":0,"widthUnit":"%","heightUnit":"PX","locked":false}}]}],"useFirstGroupAsInitialState":false,"createdOn":1638272011630},"slideInBottom":{"id":"slideInBottom","useFirstGroupAsInitialState":true,"actionItemGroups":[{"actionItems":[{"actionTypeId":"STYLE_OPACITY","config":{"delay":0,"duration":0,"target":{"id":"N/A","appliesTo":"TRIGGER_ELEMENT","useEventTarget":true},"value":0}}]},{"actionItems":[{"actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"duration":0,"target":{"id":"N/A","appliesTo":"TRIGGER_ELEMENT","useEventTarget":true},"xValue":0,"yValue":100,"xUnit":"PX","yUnit":"PX","zUnit":"PX"}}]},{"actionItems":[{"actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"outQuart","duration":1000,"target":{"id":"N/A","appliesTo":"TRIGGER_ELEMENT","useEventTarget":true},"xValue":0,"yValue":0,"xUnit":"PX","yUnit":"PX","zUnit":"PX"}},{"actionTypeId":"STYLE_OPACITY","config":{"delay":0,"easing":"outQuart","duration":1000,"target":{"id":"N/A","appliesTo":"TRIGGER_ELEMENT","useEventTarget":true},"value":1}}]}]}},"site":{"mediaQueries":[{"key":"main","min":992,"max":10000},{"key":"medium","min":768,"max":991},{"key":"small","min":480,"max":767},{"key":"tiny","min":0,"max":479}]}}'
);

export function HomeNavigationMenu({}) {
  _interactions.useInteractions(_interactionsData);

  return (
    <div
      className={DEVLINK_SCOPE_CLASS}
      style={{
        display: "contents",
      }}
    >
      <NavbarWrapper
        className={"main-navigation-home"}
        config={{
          animation: "over-right",
          easing: "ease",
          easing2: "ease",
          duration: 400,
          docHeight: false,
          collapse: "medium",
          noScroll: false,
        }}
        data-animation={"over-left"}
        data-collapse={"medium"}
        data-duration={"400"}
        tag={"div"}
      >
        <Block className={"search-content"} tag={"div"}>
          <SearchForm action={"/search"} className={"search"}>
            <Block className={"search-input-content"} tag={"div"}>
              <SearchInput
                autoFocus={false}
                className={"search-input"}
                disabled={false}
                id={"search"}
                maxLength={256}
                name={"query"}
                placeholder={"Enter Keyword"}
                required={true}
                type={"search"}
              />
            </Block>
            <FormBlockLabel className={"field-label"} htmlFor={"search-2"}>
              {"Input your search keywords and press Enter."}
            </FormBlockLabel>
            <SearchButton
              className={"button primary-button"}
              type={"submit"}
              value={"Search"}
            />
            <Block
              className={"search-cross"}
              data-w-id={"b4528ea7-433a-9461-d623-a0d243c25919"}
              tag={"div"}
            >
              {""}
            </Block>
          </SearchForm>
        </Block>
        <NavbarBrand
          className={"brand home-navigation-brand"}
          options={{
            href: "https://iriswellness.center/",
          }}
        >
          <Image
            alt={"Iris Wellness Center logo"}
            className={"image-16"}
            height={"auto"}
            loading={"lazy"}
            src={
              "https://cdn.prod.website-files.com/626354b31c6e615264e0f2b8/62675413a60c1b02dfec373c_Iris%20wellness%20-%20black%20background.png"
            }
            width={"auto"}
          />
        </NavbarBrand>
        <NavbarContainer className={"navigation-container"} tag={"div"}>
          <Block className={"navbar-top-content"} tag={"div"}>
            <Block
              className={"search-icon"}
              data-w-id={"b4528ea7-433a-9461-d623-a0d243c2591d"}
              tag={"div"}
            >
              {""}
            </Block>
            <NavbarButton className={"burger-button"} tag={"div"}>
              <Icon
                className={"menu-icon"}
                widget={{
                  type: "icon",
                  icon: "nav-menu",
                }}
              />
            </NavbarButton>
            <Block className={"navbar-bottom"} tag={"div"}>
              <Block
                className={"navbar-bottom-content"}
                data-w-id={"b4528ea7-433a-9461-d623-a0d243c25928"}
                tag={"div"}
              >
                <Link
                  block={"inline"}
                  button={false}
                  className={"logo-brown-link navbar-bottom-link"}
                  options={{
                    href: "https://iriswellness.center/",
                  }}
                >
                  <Image
                    alt={"rela-logo\n"}
                    className={"rela-logo-brown"}
                    height={"auto"}
                    loading={"lazy"}
                    src={
                      "https://cdn.prod.website-files.com/626354b31c6e615264e0f2b8/626354b41c6e616ba5e0f2e7_Vector_Smart_Object_copy.png"
                    }
                    width={"auto"}
                  />
                </Link>
                <Block className={"navigation-menu"} tag={"div"}>
                  <NavbarMenu
                    className={"navigation-menu-content"}
                    role={"navigation"}
                    tag={"nav"}
                  >
                    <DropdownWrapper
                      className={"menu-item"}
                      data-w-id={"83686f97-feca-7efe-e142-8bc3d439f233"}
                      delay={"0"}
                      hover={true}
                      tag={"div"}
                    >
                      <DropdownToggle
                        className={"menu-item-toggle-home"}
                        tag={"div"}
                      />
                      <DropdownList
                        className={"menu-dropdown-list"}
                        tag={"nav"}
                      >
                        <Block className={"menu-link-container"} tag={"div"}>
                          <DropdownLink
                            className={"dropdown-link"}
                            options={{
                              href: "#",
                            }}
                          >
                            <Span className={"text-span"}>{""}</Span>
                            {" Our Spa"}
                          </DropdownLink>
                        </Block>
                        <Block className={"menu-link-container"} tag={"div"}>
                          <DropdownLink
                            className={"dropdown-link"}
                            options={{
                              href: "#",
                            }}
                          >
                            <Span className={"text-span"}>{""}</Span>
                            {" Experts"}
                          </DropdownLink>
                        </Block>
                        <Block className={"menu-link-container"} tag={"div"}>
                          <DropdownLink
                            className={"dropdown-link"}
                            options={{
                              href: "#",
                            }}
                          >
                            <Span className={"text-span"}>{""}</Span>
                            {" Experience"}
                          </DropdownLink>
                        </Block>
                        <Block className={"menu-link-container"} tag={"div"}>
                          <DropdownLink
                            className={"dropdown-link"}
                            options={{
                              href: "#",
                            }}
                          >
                            <Span className={"text-span"}>{""}</Span>
                            {" treatments"}
                          </DropdownLink>
                        </Block>
                        <Block className={"menu-link-container"} tag={"div"}>
                          <DropdownLink
                            className={"dropdown-link"}
                            options={{
                              href: "#",
                            }}
                          >
                            <Span className={"text-span"}>{""}</Span>
                            {" Sauna Rooms"}
                          </DropdownLink>
                        </Block>
                        <Block className={"menu-link-container"} tag={"div"}>
                          <DropdownLink
                            className={"dropdown-link"}
                            options={{
                              href: "#",
                            }}
                          >
                            <Span className={"text-span"}>{""}</Span>
                            {" Pricing"}
                          </DropdownLink>
                        </Block>
                        <Block className={"menu-link-container"} tag={"div"}>
                          <DropdownLink
                            className={"dropdown-link"}
                            options={{
                              href: "#",
                            }}
                          >
                            <Span className={"text-span"}>{""}</Span>
                            {" reviews"}
                          </DropdownLink>
                        </Block>
                        <Block className={"menu-link-container"} tag={"div"}>
                          <DropdownLink
                            className={"dropdown-link"}
                            options={{
                              href: "#",
                            }}
                          >
                            <Span className={"text-span"}>{""}</Span>
                            {" Appointment"}
                          </DropdownLink>
                        </Block>
                        <Block className={"menu-link-container"} tag={"div"}>
                          <DropdownLink
                            className={"dropdown-link"}
                            options={{
                              href: "#",
                            }}
                          >
                            <Span className={"text-span"}>{""}</Span>
                            {" Locations"}
                          </DropdownLink>
                        </Block>
                        <Block className={"menu-link-container"} tag={"div"}>
                          <DropdownLink
                            className={"dropdown-link"}
                            options={{
                              href: "#",
                            }}
                          >
                            <Span className={"text-span"}>{""}</Span>
                            {" F.A.Q."}
                          </DropdownLink>
                        </Block>
                      </DropdownList>
                    </DropdownWrapper>
                    <DropdownWrapper
                      className={"menu-item"}
                      data-w-id={"b4528ea7-433a-9461-d623-a0d243c25934"}
                      delay={"0"}
                      hover={true}
                      tag={"div"}
                    >
                      <DropdownToggle
                        className={"menu-item-toggle-home"}
                        tag={"div"}
                      />
                      <DropdownList
                        className={"menu-dropdown-list"}
                        tag={"nav"}
                      >
                        <Block className={"menu-link-container"} tag={"div"}>
                          <DropdownLink
                            className={"dropdown-link"}
                            options={{
                              href: "#",
                            }}
                          >
                            <Span className={"text-span"}>{""}</Span>
                            {" Deep Tissue Massage"}
                          </DropdownLink>
                        </Block>
                        <Block className={"menu-link-container"} tag={"div"}>
                          <DropdownLink
                            className={"dropdown-link"}
                            options={{
                              href: "#",
                            }}
                          >
                            <Span className={"text-span"}>{""}</Span>
                            {" Hydro Therapy"}
                          </DropdownLink>
                        </Block>
                        <Block className={"menu-link-container"} tag={"div"}>
                          <DropdownLink
                            className={"dropdown-link"}
                            options={{
                              href: "#",
                            }}
                          >
                            <Span className={"text-span"}>{""}</Span>
                            {" Reflexology"}
                          </DropdownLink>
                        </Block>
                      </DropdownList>
                    </DropdownWrapper>
                    <DropdownWrapper
                      className={"menu-item"}
                      data-w-id={"11c8f294-e266-0b81-f828-f0051d5ecceb"}
                      delay={"0"}
                      hover={true}
                      tag={"div"}
                    >
                      <DropdownToggle
                        className={"menu-item-toggle-home"}
                        tag={"div"}
                      />
                      <DropdownList
                        className={"menu-dropdown-list"}
                        tag={"nav"}
                      >
                        <Block className={"menu-link-container"} tag={"div"}>
                          <DropdownLink
                            className={"dropdown-link"}
                            options={{
                              href: "#",
                            }}
                          >
                            <Span className={"text-span"}>{""}</Span>
                            {" MEMBERSHIP"}
                          </DropdownLink>
                        </Block>
                        <Block className={"menu-link-container"} tag={"div"}>
                          <DropdownLink
                            className={"dropdown-link"}
                            options={{
                              href: "#",
                            }}
                          >
                            <Span className={"text-span"}>{""}</Span>
                            {" Gift cards"}
                          </DropdownLink>
                        </Block>
                        <Block className={"menu-link-container"} tag={"div"}>
                          <DropdownLink
                            className={"dropdown-link"}
                            options={{
                              href: "#",
                            }}
                          >
                            <Span className={"text-span"}>{""}</Span>
                            {" packages"}
                          </DropdownLink>
                        </Block>
                      </DropdownList>
                    </DropdownWrapper>
                    <Block className={"book-now-button-content"} tag={"div"}>
                      <Link
                        block={""}
                        button={true}
                        className={"book-now-button book-now-small-button"}
                        options={{
                          href: "https://iriswellness.center/template/appointment",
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
                    href: "https://iriswellness.center/template/appointment",
                  }}
                >
                  {"BOOK NOW!"}
                </Link>
              </Block>
            </Block>
            <Block className={"div-block-2"} tag={"div"}>
              <Block className={"home-cart-container"} tag={"div"} />
              <Block
                className={"buy-theme-button-wrapper"}
                data-w-id={"0d4fe189-3c10-266a-8a0e-efe560b98432"}
                tag={"div"}
              >
                <Block className={"buy-theme-button-background"} tag={"div"} />
              </Block>
            </Block>
            <Block
              className={"search-icon mobile-search-icon"}
              data-w-id={"d46101ad-f9b0-a7ed-50a0-4ae2e89db0b2"}
              tag={"div"}
            >
              {""}
            </Block>
          </Block>
        </NavbarContainer>
      </NavbarWrapper>
    </div>
  );
}
