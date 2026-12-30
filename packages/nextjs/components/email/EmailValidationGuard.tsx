"use client";
import {useEffect} from "react";
import {getEmailValidationError} from "../../lib/emailValidation";
export default function EmailValidationGuard(){useEffect(()=>{const check=(e:Event)=>{const t=e.target as HTMLInputElement;if(t?.type!=="email")return;const err=t.value?getEmailValidationError(t.value):"";t.setCustomValidity(err);if(e.type==="focusout"&&err)t.reportValidity();};document.addEventListener("input",check,true);document.addEventListener("focusout",check,true);return()=>{document.removeEventListener("input",check,true);document.removeEventListener("focusout",check,true);};},[]);return null;}
