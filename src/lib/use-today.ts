"use client";

import { useSyncExternalStore } from "react";
import { todayInIndia } from "./event-dates";

const subscribe = () => () => {};

/** Null in the prerendered HTML: the build day must not decide what is live. */
export const useToday = () => useSyncExternalStore(subscribe, todayInIndia, () => null);
