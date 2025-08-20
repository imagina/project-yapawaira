/*!
  * Bootstrap v4.6.2 (https://getbootstrap.com/)
  * Copyright 2011-2022 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
  * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
  */
!function(t,e){"object"==typeof exports&&"undefined"!=typeof module?e(exports,require("jquery"),require("popper.js")):"function"==typeof define&&define.amd?define(["exports","jquery","popper.js"],e):e((t="undefined"!=typeof globalThis?globalThis:t||self).bootstrap={},t.jQuery,t.Popper)}(this,(function(t,e,n){"use strict";function i(t){return t&&"object"==typeof t&&"default"in t?t:{default:t}}var o=i(e),a=i(n);function s(t,e){for(var n=0;n<e.length;n++){var i=e[n];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(t,i.key,i)}}function l(t,e,n){return e&&s(t.prototype,e),n&&s(t,n),Object.defineProperty(t,"prototype",{writable:!1}),t}function r(){return r=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var i in n)Object.prototype.hasOwnProperty.call(n,i)&&(t[i]=n[i])}return t},r.apply(this,arguments)}function u(t,e){return u=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t},u(t,e)}var f="transitionend";var d={TRANSITION_END:"bsTransitionEnd",getUID:function(t){do{t+=~~(1e6*Math.random())}while(document.getElementById(t));return t},getSelectorFromElement:function(t){var e=t.getAttribute("data-target");if(!e||"#"===e){var n=t.getAttribute("href");e=n&&"#"!==n?n.trim():""}try{return document.querySelector(e)?e:null}catch(t){return null}},getTransitionDurationFromElement:function(t){if(!t)return 0;var e=o.default(t).css("transition-duration"),n=o.default(t).css("transition-delay"),i=parseFloat(e),a=parseFloat(n);return i||a?(e=e.split(",")[0],n=n.split(",")[0],1e3*(parseFloat(e)+parseFloat(n))):0},reflow:function(t){return t.offsetHeight},triggerTransitionEnd:function(t){o.default(t).trigger(f)},supportsTransitionEnd:function(){return Boolean(f)},isElement:function(t){return(t[0]||t).nodeType},typeCheckConfig:function(t,e,n){for(var i in n)if(Object.prototype.hasOwnProperty.call(n,i)){var o=n[i],a=e[i],s=a&&d.isElement(a)?"element":null===(l=a)||"undefined"==typeof l?""+l:{}.toString.call(l).match(/\s([a-z]+)/i)[1].toLowerCase();if(!new RegExp(o).test(s))throw new Error(t.toUpperCase()+': Option "'+i+'" provided type "'+s+'" but expected type "'+o+'".')}var l},findShadowRoot:function(t){if(!document.documentElement.attachShadow)return null;if("function"==typeof t.getRootNode){var e=t.getRootNode();return e instanceof ShadowRoot?e:null}return t instanceof ShadowRoot?t:t.parentNode?d.findShadowRoot(t.parentNode):null},jQueryDetection:function(){if("undefined"==typeof o.default)throw new TypeError("Bootstrap's JavaScript requires jQuery. jQuery must be included before Bootstrap's JavaScript.");var t=o.default.fn.jquery.split(" ")[0].split(".");if(t[0]<2&&t[1]<9||1===t[0]&&9===t[1]&&t[2]<1||t[0]>=4)throw new Error("Bootstrap's JavaScript requires at least jQuery v1.9.1 but less than v4.0.0")}};d.jQueryDetection(),o.default.fn.emulateTransitionEnd=function(t){var e=this,n=!1;return o.default(this).one(d.TRANSITION_END,(function(){n=!0})),setTimeout((function(){n||d.triggerTransitionEnd(e)}),t),this},o.default.event.special[d.TRANSITION_END]={bindType:f,delegateType:f,handle:function(t){if(o.default(t.target).is(this))return t.handleObj.handler.apply(this,arguments)}};var c="bs.alert",h=o.default.fn.alert,g=function(){function t(t){this._element=t}var e=t.prototype;return e.close=function(t){var e=this._element;t&&(e=this._getRootElement(t)),this._triggerCloseEvent(e).isDefaultPrevented()||this._removeElement(e)},e.dispose=function(){o.default.removeData(this._element,c),this._element=null},e._getRootElement=function(t){var e=d.getSelectorFromElement(t),n=!1;return e&&(n=document.querySelector(e)),n||(n=o.default(t).closest(".alert")[0]),n},e._triggerCloseEvent=function(t){var e=o.default.Event("close.bs.alert");return o.default(t).trigger(e),e},e._removeElement=function(t){var e=this;if(o.default(t).removeClass("show"),o.default(t).hasClass("fade")){var n=d.getTransitionDurationFromElement(t);o.default(t).one(d.TRANSITION_END,(function(n){return e._destroyElement(t,n)})).emulateTransitionEnd(n)}else this._destroyElement(t)},e._destroyElement=function(t){o.default(t).detach().trigger("closed.bs.alert").remove()},t._jQueryInterface=function(e){return this.each((function(){var n=o.default(this),i=n.data(c);i||(i=new t(this),n.data(c,i)),"close"===e&&i[e](this)}))},t._handleDismiss=function(t){return function(e){e&&e.preventDefault(),t.close(this)}},l(t,null,[{key:"VERSION",get:function(){return"4.6.2"}}]),t}();o.default(document).on("click.bs.alert.data-api",'[data-dismiss="alert"]',g._handleDismiss(new g)),o.default.fn.alert=g._jQueryInterface,o.default.fn.alert.Constructor=g,o.default.fn.alert.noConflict=function(){return o.default.fn.alert=h,g._jQueryInterface};var m="bs.button",p=o.default.fn.button,_="active",v='[data-toggle^="button"]',y='input:not([type="hidden"])',b=".btn",E=function(){function t(t){this._element=t,this.shouldAvoidTriggerChange=!1}var e=t.prototype;return e.toggle=function(){var t=!0,e=!0,n=o.default(this._element).closest('[data-toggle="buttons"]')[0];if(n){var i=this._element.querySelector(y);if(i){if("radio"===i.type)if(i.checked&&this._element.classList.contains(_))t=!1;else{var a=n.querySelector(".active");a&&o.default(a).removeClass(_)}t&&("checkbox"!==i.type&&"radio"!==i.type||(i.checked=!this._element.classList.contains(_)),this.shouldAvoidTriggerChange||o.default(i).trigger("change")),i.focus(),e=!1}}this._element.hasAttribute("disabled")||this._element.classList.contains("disabled")||(e&&this._element.setAttribute("aria-pressed",!this._element.classList.contains(_)),t&&o.default(this._element).toggleClass(_))},e.dispose=function(){o.default.removeData(this._element,m),this._element=null},t._jQueryInterface=function(e,n){return this.each((function(){var i=o.default(this),a=i.data(m);a||(a=new t(this),i.data(m,a)),a.shouldAvoidTriggerChange=n,"toggle"===e&&a[e]()}))},l(t,null,[{key:"VERSION",get:function(){return"4.6.2"}}]),t}();o.default(document).on("click.bs.button.data-api",v,(function(t){var e=t.target,n=e;if(o.default(e).hasClass("btn")||(e=o.default(e).closest(b)[0]),!e||e.hasAttribute("disabled")||e.classList.contains("disabled"))t.preventDefault();else{var i=e.querySelector(y);if(i&&(i.hasAttribute("disabled")||i.classList.contains("disabled")))return void t.preventDefault();"INPUT"!==n.tagName&&"LABEL"===e.tagName||E._jQueryInterface.call(o.default(e),"toggle","INPUT"===n.tagName)}})).on("focus.bs.button.data-api blur.bs.button.data-api",v,(function(t){var e=o.default(t.target).closest(b)[0];o.default(e).toggleClass("focus",/^focus(in)?$/.test(t.type))})),o.default(window).on("load.bs.button.data-api",(function(){for(var t=[].slice.call(document.querySelectorAll('[data-toggle="buttons"] .btn')),e=0,n=t.length;e<n;e++){var i=t[e],o=i.querySelector(y);o.checked||o.hasAttribute("checked")?i.classList.add(_):i.classList.remove(_)}for(var a=0,s=(t=[].slice.call(document.querySelectorAll('[data-toggle="button"]'))).length;a<s;a++){var l=t[a];"true"===l.getAttribute("aria-pressed")?l.classList.add(_):l.classList.remove(_)}})),o.default.fn.button=E._jQueryInterface,o.default.fn.button.Constructor=E,o.default.fn.button.noConflict=function(){return o.default.fn.button=p,E._jQueryInterface};var T="carousel",w="bs.carousel",C=o.default.fn[T],S="active",N="next",D="prev",A="slid.bs.carousel",I=".active.carousel-item",k={interval:5e3,keyboard:!0,slide:!1,pause:"hover",wrap:!0,touch:!0},O={interval:"(number|boolean)",keyboard:"boolean",slide:"(boolean|string)",pause:"(string|boolean)",wrap:"boolean",touch:"boolean"},j={TOUCH:"touch",PEN:"pen"},P=function(){function t(t,e){this._items=null,this._interval=null,this._activeElement=null,this._isPaused=!1,this._isSliding=!1,this.touchTimeout=null,this.touchStartX=0,this.touchDeltaX=0,this._config=this._getConfig(e),this._element=t,this._indicatorsElement=this._element.querySelector(".carousel-indicators"),this._touchSupported="ontouchstart"in document.documentElement||navigator.maxTouchPoints>0,this._pointerEvent=Boolean(window.PointerEvent||window.MSPointerEvent),this._addEventListeners()}var e=t.prototype;return e.next=function(){this._isSliding||this._slide(N)},e.nextWhenVisible=function(){var t=o.default(this._element);!document.hidden&&t.is(":visible")&&"hidden"!==t.css("visibility")&&this.next()},e.prev=function(){this._isSliding||this._slide(D)},e.pause=function(t){t||(this._isPaused=!0),this._element.querySelector(".carousel-item-next, .carousel-item-prev")&&(d.triggerTransitionEnd(this._element),this.cycle(!0)),clearInterval(this._interval),this._interval=null},e.cycle=function(t){t||(this._isPaused=!1),this._interval&&(clearInterval(this._interval),this._interval=null),this._config.interval&&!this._isPaused&&(this._updateInterval(),this._interval=setInterval((document.visibilityState?this.nextWhenVisible:this.next).bind(this),this._config.interval))},e.to=function(t){var e=this;this._activeElement=this._element.querySelector(I);var n=this._getItemIndex(this._activeElement);if(!(t>this._items.length-1||t<0))if(this._isSliding)o.default(this._element).one(A,(function(){return e.to(t)}));else{if(n===t)return this.pause(),void this.cycle();var i=t>n?N:D;this._slide(i,this._items[t])}},e.dispose=function(){o.default(this._element).off(".bs.carousel"),o.default.removeData(this._element,w),this._items=null,this._config=null,this._element=null,this._interval=null,this._isPaused=null,this._isSliding=null,this._activeElement=null,this._indicatorsElement=null},e._getConfig=function(t){return t=r({},k,t),d.typeCheckConfig(T,t,O),t},e._handleSwipe=function(){var t=Math.abs(this.touchDeltaX);if(!(t<=40)){var e=t/this.touchDeltaX;this.touchDeltaX=0,e>0&&this.prev(),e<0&&this.next()}},e._addEventListeners=function(){var t=this;this._config.keyboard&&o.default(this._element).on("keydown.bs.carousel",(function(e){return t._keydown(e)})),"hover"===this._config.pause&&o.default(this._element).on("mouseenter.bs.carousel",(function(e){return t.pause(e)})).on("mouseleave.bs.carousel",(function(e){return t.cycle(e)})),this._config.touch&&this._addTouchEventListeners()},e._addTouchEventListeners=function(){var t=this;if(this._touchSupported){var e=function(e){t._pointerEvent&&j[e.originalEvent.pointerType.toUpperCase()]?t.touchStartX=e.originalEvent.clientX:t._pointerEvent||(t.touchStartX=e.originalEvent.touches[0].clientX)},n=function(e){t._pointerEvent&&j[e.originalEvent.pointerType.toUpperCase()]&&(t.touchDeltaX=e.originalEvent.clientX-t.touchStartX),t._handleSwipe(),"hover"===t._config.pause&&(t.pause(),t.touchTimeout&&clearTimeout(t.touchTimeout),t.touchTimeout=setTimeout((function(e){return t.cycle(e)}),500+t._config.interval))};o.default(this._element.querySelectorAll(".carousel-item img")).on("dragstart.bs.carousel",(function(t){return t.preventDefault()})),this._pointerEvent?(o.default(this._element).on("pointerdown.bs.carousel",(function(t){return e(t)})),o.default(this._element).on("pointerup.bs.carousel",(function(t){return n(t)})),this._element.classList.add("pointer-event")):(o.default(this._element).on("touchstart.bs.carousel",(function(t){return e(t)})),o.default(this._element).on("touchmove.bs.carousel",(function(e){return function(e){t.touchDeltaX=e.originalEvent.touches&&e.originalEvent.touches.length>1?0:e.originalEvent.touches[0].clientX-t.touchStartX}(e)})),o.default(this._element).on("touchend.bs.carousel",(function(t){return n(t)})))}},e._keydown=function(t){if(!/input|textarea/i.test(t.target.tagName))switch(t.which){case 37:t.preventDefault(),this.prev();break;case 39:t.preventDefault(),this.next()}},e._getItemIndex=function(t){return this._items=t&&t.parentNode?[].slice.call(t.parentNode.querySelectorAll(".carousel-item")):[],this._items.indexOf(t)},e._getItemByDirection=function(t,e){var n=t===N,i=t===D,o=this._getItemIndex(e),a=this._items.length-1;if((i&&0===o||n&&o===a)&&!this._config.wrap)return e;var s=(o+(t===D?-1:1))%this._items.length;return-1===s?this._items[this._items.length-1]:this._items[s]},e._triggerSlideEvent=function(t,e){var n=this._getItemIndex(t),i=this._getItemIndex(this._element.querySelector(I)),a=o.default.Event("slide.bs.carousel",{relatedTarget:t,direction:e,from:i,to:n});return o.default(this._element).trigger(a),a},e._setActiveIndicatorElement=function(t){if(this._indicatorsElement){var e=[].slice.call(this._indicatorsElement.querySelectorAll(".active"));o.default(e).removeClass(S);var n=this._indicatorsElement.children[this._getItemIndex(t)];n&&o.default(n).addClass(S)}},e._updateInterval=function(){var t=this._activeElement||this._element.querySelector(I);if(t){var e=parseInt(t.getAttribute("data-interval"),10);e?(this._config.defaultInterval=this._config.defaultInterval||this._config.interval,this._config.interval=e):this._config.interval=this._config.defaultInterval||this._config.interval}},e._slide=function(t,e){var n,i,a,s=this,l=this._element.querySelector(I),r=this._getItemIndex(l),u=e||l&&this._getItemByDirection(t,l),f=this._getItemIndex(u),c=Boolean(this._interval);if(t===N?(n="carousel-item-left",i="carousel-item-next",a="left"):(n="carousel-item-right",i="carousel-item-prev",a="right"),u&&o.default(u).hasClass(S))this._isSliding=!1;else if(!this._triggerSlideEvent(u,a).isDefaultPrevented()&&l&&u){this._isSliding=!0,c&&this.pause(),this._setActiveIndicatorElement(u),this._activeElement=u;var h=o.default.Event(A,{relatedTarget:u,direction:a,from:r,to:f});if(o.default(this._element).hasClass("slide")){o.default(u).addClass(i),d.reflow(u),o.default(l).addClass(n),o.default(u).addClass(n);var g=d.getTransitionDurationFromElement(l);o.default(l).one(d.TRANSITION_END,(function(){o.default(u).removeClass(n+" "+i).addClass(S),o.default(l).removeClass("active "+i+" "+n),s._isSliding=!1,setTimeout((function(){return o.default(s._element).trigger(h)}),0)})).emulateTransitionEnd(g)}else o.default(l).removeClass(S),o.default(u).addClass(S),this._isSliding=!1,o.default(this._element).trigger(h);c&&this.cycle()}},t._jQueryInterface=function(e){return this.each((function(){var n=o.default(this).data(w),i=r({},k,o.default(this).data());"object"==typeof e&&(i=r({},i,e));var a="string"==typeof e?e:i.slide;if(n||(n=new t(this,i),o.default(this).data(w,n)),"number"==typeof e)n.to(e);else if("string"==typeof a){if("undefined"==typeof n[a])throw new TypeError('No method named "'+a+'"');n[a]()}else i.interval&&i.ride&&(n.pause(),n.cycle())}))},t._dataApiClickHandler=function(e){var n=d.getSelectorFromElement(this);if(n){var i=o.default(n)[0];if(i&&o.default(i).hasClass("carousel")){var a=r({},o.default(i).data(),o.default(this).data()),s=this.getAttribute("data-slide-to");s&&(a.interval=!1),t._jQueryInterface.call(o.default(i),a),s&&o.default(i).data(w).to(s),e.preventDefault()}}},l(t,null,[{key:"VERSION",get:function(){return"4.6.2"}},{key:"Default",get:function(){return k}}]),t}();o.default(document).on("click.bs.carousel.data-api","[data-slide], [data-slide-to]",P._dataApiClickHandler),o.default(window).on("load.bs.carousel.data-api",(function(){for(var t=[].slice.call(document.querySelectorAll('[data-ride="carousel"]')),e=0,n=t.length;e<n;e++){var i=o.default(t[e]);P._jQueryInterface.call(i,i.data())}})),o.default.fn[T]=P._jQueryInterface,o.default.fn[T].Constructor=P,o.default.fn[T].noConflict=function(){return o.default.fn[T]=C,P._jQueryInterface};var L="collapse",R="bs.collapse",x=o.default.fn[L],q="show",F="collapse",Q="collapsing",B="collapsed",H="width",U='[data-toggle="collapse"]',M={toggle:!0,parent:""},W={toggle:"boolean",parent:"(string|element)"},V=function(){function t(t,e){this._isTransitioning=!1,this._element=t,this._config=this._getConfig(e),this._triggerArray=[].slice.call(document.querySelectorAll('[data-toggle="collapse"][href="#'+t.id+'"],[data-toggle="collapse"][data-target="#'+t.id+'"]'));for(var n=[].slice.call(document.querySelectorAll(U)),i=0,o=n.length;i<o;i++){var a=n[i],s=d.getSelectorFromElement(a),l=[].slice.call(document.querySelectorAll(s)).filter((function(e){return e===t}));null!==s&&l.length>0&&(this._selector=s,this._triggerArray.push(a))}this._parent=this._config.parent?this._getParent():null,this._config.parent||this._addAriaAndCollapsedClass(this._element,this._triggerArray),this._config.toggle&&this.toggle()}var e=t.prototype;return e.toggle=function(){o.default(this._element).hasClass(q)?this.hide():this.show()},e.show=function(){var e,n,i=this;if(!(this._isTransitioning||o.default(this._element).hasClass(q)||(this._parent&&0===(e=[].slice.call(this._parent.querySelectorAll(".show, .collapsing")).filter((function(t){return"string"==typeof i._config.parent?t.getAttribute("data-parent")===i._config.parent:t.classList.contains(F)}))).length&&(e=null),e&&(n=o.default(e).not(this._selector).data(R))&&n._isTransitioning))){var a=o.default.Event("show.bs.collapse");if(o.default(this._element).trigger(a),!a.isDefaultPrevented()){e&&(t._jQueryInterface.call(o.default(e).not(this._selector),"hide"),n||o.default(e).data(R,null));var s=this._getDimension();o.default(this._element).removeClass(F).addClass(Q),this._element.style[s]=0,this._triggerArray.length&&o.default(this._triggerArray).removeClass(B).attr("aria-expanded",!0),this.setTransitioning(!0);var l="scroll"+(s[0].toUpperCase()+s.slice(1)),r=d.getTransitionDurationFromElement(this._element);o.default(this._element).one(d.TRANSITION_END,(function(){o.default(i._element).removeClass(Q).addClass("collapse show"),i._element.style[s]="",i.setTransitioning(!1),o.default(i._element).trigger("shown.bs.collapse")})).emulateTransitionEnd(r),this._element.style[s]=this._element[l]+"px"}}},e.hide=function(){var t=this;if(!this._isTransitioning&&o.default(this._element).hasClass(q)){var e=o.default.Event("hide.bs.collapse");if(o.default(this._element).trigger(e),!e.isDefaultPrevented()){var n=this._getDimension();this._element.style[n]=this._element.getBoundingClientRect()[n]+"px",d.reflow(this._element),o.default(this._element).addClass(Q).removeClass("collapse show");var i=this._triggerArray.length;if(i>0)for(var a=0;a<i;a++){var s=this._triggerArray[a],l=d.getSelectorFromElement(s);null!==l&&(o.default([].slice.call(document.querySelectorAll(l))).hasClass(q)||o.default(s).addClass(B).attr("aria-expanded",!1))}this.setTransitioning(!0),this._element.style[n]="";var r=d.getTransitionDurationFromElement(this._element);o.default(this._element).one(d.TRANSITION_END,(function(){t.setTransitioning(!1),o.default(t._element).removeClass(Q).addClass(F).trigger("hidden.bs.collapse")})).emulateTransitionEnd(r)}}},e.setTransitioning=function(t){this._isTransitioning=t},e.dispose=function(){o.default.removeData(this._element,R),this._config=null,this._parent=null,this._element=null,this._triggerArray=null,this._isTransitioning=null},e._getConfig=function(t){return(t=r({},M,t)).toggle=Boolean(t.toggle),d.typeCheckConfig(L,t,W),t},e._getDimension=function(){return o.default(this._element).hasClass(H)?H:"height"},e._getParent=function(){var e,n=this;d.isElement(this._config.parent)?(e=this._config.parent,"undefined"!=typeof this._config.parent.jquery&&(e=this._config.parent[0])):e=document.querySelector(this._config.parent);var i='[data-toggle="collapse"][data-parent="'+this._config.parent+'"]',a=[].slice.call(e.querySelectorAll(i));return o.default(a).each((function(e,i){n._addAriaAndCollapsedClass(t._getTargetFromElement(i),[i])})),e},e._addAriaAndCollapsedClass=function(t,e){var n=o.default(t).hasClass(q);e.length&&o.default(e).toggleClass(B,!n).attr("aria-expanded",n)},t._getTargetFromElement=function(t){var e=d.getSelectorFromElement(t);return e?document.querySelector(e):null},t._jQueryInterface=function(e){return this.each((function(){var n=o.default(this),i=n.data(R),a=r({},M,n.data(),"object"==typeof e&&e?e:{});if(!i&&a.toggle&&"string"==typeof e&&/show|hide/.test(e)&&(a.toggle=!1),i||(i=new t(this,a),n.data(R,i)),"string"==typeof e){if("undefined"==typeof i[e])throw new TypeError('No method named "'+e+'"');i[e]()}}))},l(t,null,[{key:"VERSION",get:function(){return"4.6.2"}},{key:"Default",get:function(){return M}}]),t}();o.default(document).on("click.bs.collapse.data-api",U,(function(t){"A"===t.currentTarget.tagName&&t.preventDefault();var e=o.default(this),n=d.getSelectorFromElement(this),i=[].slice.call(document.querySelectorAll(n));o.default(i).each((function(){var t=o.default(this),n=t.data(R)?"toggle":e.data();V._jQueryInterface.call(t,n)}))})),o.default.fn[L]=V._jQueryInterface,o.default.fn[L].Constructor=V,o.default.fn[L].noConflict=function(){return o.default.fn[L]=x,V._jQueryInterface};var z="dropdown",K="bs.dropdown",X=o.default.fn[z],Y=new RegExp("38|40|27"),$="disabled",J="show",G="dropdown-menu-right",Z="hide.bs.dropdown",tt="hidden.bs.dropdown",et="click.bs.dropdown.data-api",nt="keydown.bs.dropdown.data-api",it='[data-toggle="dropdown"]',ot=".dropdown-menu",at={offset:0,flip:!0,boundary:"scrollParent",reference:"toggle",display:"dynamic",popperConfig:null},st={offset:"(number|string|function)",flip:"boolean",boundary:"(string|element)",reference:"(string|element)",display:"string",popperConfig:"(null|object)"},lt=function(){function t(t,e){this._element=t,this._popper=null,this._config=this._getConfig(e),this._menu=this._getMenuElement(),this._inNavbar=this._detectNavbar(),this._addEventListeners()}var e=t.prototype;return e.toggle=function(){if(!this._element.disabled&&!o.default(this._element).hasClass($)){var e=o.default(this._menu).hasClass(J);t._clearMenus(),e||this.show(!0)}},e.show=function(e){if(void 0===e&&(e=!1),!(this._element.disabled||o.default(this._element).hasClass($)||o.default(this._menu).hasClass(J))){var n={relatedTarget:this._element},i=o.default.Event("show.bs.dropdown",n),s=t._getParentFromElement(this._element);if(o.default(s).trigger(i),!i.isDefaultPrevented()){if(!this._inNavbar&&e){if("undefined"==typeof a.default)throw new TypeError("Bootstrap's dropdowns require Popper (https://popper.js.org)");var l=this._element;"parent"===this._config.reference?l=s:d.isElement(this._config.reference)&&(l=this._config.reference,"undefined"!=typeof this._config.reference.jquery&&(l=this._config.reference[0])),"scrollParent"!==this._config.boundary&&o.default(s).addClass("position-static"),this._popper=new a.default(l,this._menu,this._getPopperConfig())}"ontouchstart"in document.documentElement&&0===o.default(s).closest(".navbar-nav").length&&o.default(document.body).children().on("mouseover",null,o.default.noop),this._element.focus(),this._element.setAttribute("aria-expanded",!0),o.default(this._menu).toggleClass(J),o.default(s).toggleClass(J).trigger(o.default.Event("shown.bs.dropdown",n))}}},e.hide=function(){if(!this._element.disabled&&!o.default(this._element).hasClass($)&&o.default(this._menu).hasClass(J)){var e={relatedTarget:this._element},n=o.default.Event(Z,e),i=t._getParentFromElement(this._element);o.default(i).trigger(n),n.isDefaultPrevented()||(this._popper&&this._popper.destroy(),o.default(this._menu).toggleClass(J),o.default(i).toggleClass(J).trigger(o.default.Event(tt,e)))}},e.dispose=function(){o.default.removeData(this._element,K),o.default(this._element).off(".bs.dropdown"),this._element=null,this._menu=null,null!==this._popper&&(this._popper.destroy(),this._popper=null)},e.update=function(){this._inNavbar=this._detectNavbar(),null!==this._popper&&this._popper.scheduleUpdate()},e._addEventListeners=function(){var t=this;o.default(this._element).on("click.bs.dropdown",(function(e){e.preventDefault(),e.stopPropagation(),t.toggle()}))},e._getConfig=function(t){return t=r({},this.constructor.Default,o.default(this._element).data(),t),d.typeCheckConfig(z,t,this.constructor.DefaultType),t},e._getMenuElement=function(){if(!this._menu){var e=t._getParentFromElement(this._element);e&&(this._menu=e.querySelector(ot))}return this._menu},e._getPlacement=function(){var t=o.default(this._element.parentNode),e="bottom-start";return t.hasClass("dropup")?e=o.default(this._menu).hasClass(G)?"top-end":"top-start":t.hasClass("dropright")?e="right-start":t.hasClass("dropleft")?e="left-start":o.default(this._menu).hasClass(G)&&(e="bottom-end"),e},e._detectNavbar=function(){return o.default(this._element).closest(".navbar").length>0},e._getOffset=function(){var t=this,e={};return"function"==typeof this._config.offset?e.fn=function(e){return e.offsets=r({},e.offsets,t._config.offset(e.offsets,t._element)),e}:e.offset=this._config.offset,e},e._getPopperConfig=function(){var t={placement:this._getPlacement(),modifiers:{offset:this._getOffset(),flip:{enabled:this._config.flip},preventOverflow:{boundariesElement:this._config.boundary}}};return"static"===this._config.display&&(t.modifiers.applyStyle={enabled:!1}),r({},t,this._config.popperConfig)},t._jQueryInterface=function(e){return this.each((function(){var n=o.default(this).data(K);if(n||(n=new t(this,"object"==typeof e?e:null),o.default(this).data(K,n)),"string"==typeof e){if("undefined"==typeof n[e])throw new TypeError('No method named "'+e+'"');n[e]()}}))},t._clearMenus=function(e){if(!e||3!==e.which&&("keyup"!==e.type||9===e.which))for(var n=[].slice.call(document.querySelectorAll(it)),i=0,a=n.length;i<a;i++){var s=t._getParentFromElement(n[i]),l=o.default(n[i]).data(K),r={relatedTarget:n[i]};if(e&&"click"===e.type&&(r.clickEvent=e),l){var u=l._menu;if(o.default(s).hasClass(J)&&!(e&&("click"===e.type&&/input|textarea/i.test(e.target.tagName)||"keyup"===e.type&&9===e.which)&&o.default.contains(s,e.target))){var f=o.default.Event(Z,r);o.default(s).trigger(f),f.isDefaultPrevented()||("ontouchstart"in document.documentElement&&o.default(document.body).children().off("mouseover",null,o.default.noop),n[i].setAttribute("aria-expanded","false"),l._popper&&l._popper.destroy(),o.default(u).removeClass(J),o.default(s).removeClass(J).trigger(o.default.Event(tt,r)))}}}},t._getParentFromElement=function(t){var e,n=d.getSelectorFromElement(t);return n&&(e=document.querySelector(n)),e||t.parentNode},t._dataApiKeydownHandler=function(e){if(!(/input|textarea/i.test(e.target.tagName)?32===e.which||27!==e.which&&(40!==e.which&&38!==e.which||o.default(e.target).closest(ot).length):!Y.test(e.which))&&!this.disabled&&!o.default(this).hasClass($)){var n=t._getParentFromElement(this),i=o.default(n).hasClass(J);if(i||27!==e.which){if(e.preventDefault(),e.stopPropagation(),!i||27===e.which||32===e.which)return 27===e.which&&o.default(n.querySelector(it)).trigger("focus"),void o.default(this).trigger("click");var a=[].slice.call(n.querySelectorAll(".dropdown-menu .dropdown-item:not(.disabled):not(:disabled)")).filter((function(t){return o.default(t).is(":visible")}));if(0!==a.length){var s=a.indexOf(e.target);38===e.which&&s>0&&s--,40===e.which&&s<a.length-1&&s++,s<0&&(s=0),a[s].focus()}}}},l(t,null,[{key:"VERSION",get:function(){return"4.6.2"}},{key:"Default",get:function(){return at}},{key:"DefaultType",get:function(){return st}}]),t}();o.default(document).on(nt,it,lt._dataApiKeydownHandler).on(nt,ot,lt._dataApiKeydownHandler).on(et+" keyup.bs.dropdown.data-api",lt._clearMenus).on(et,it,(function(t){t.preventDefault(),t.stopPropagation(),lt._jQueryInterface.call(o.default(this),"toggle")})).on(et,".dropdown form",(function(t){t.stopPropagation()})),o.default.fn[z]=lt._jQueryInterface,o.default.fn[z].Constructor=lt,o.default.fn[z].noConflict=function(){return o.default.fn[z]=X,lt._jQueryInterface};var rt="bs.modal",ut=o.default.fn.modal,ft="modal-open",dt="fade",ct="show",ht="modal-static",gt="hidden.bs.modal",mt="show.bs.modal",pt="focusin.bs.modal",_t="resize.bs.modal",vt="click.dismiss.bs.modal",yt="keydown.dismiss.bs.modal",bt="mousedown.dismiss.bs.modal",Et=".fixed-top, .fixed-bottom, .is-fixed, .sticky-top",Tt={backdrop:!0,keyboard:!0,focus:!0,show:!0},wt={backdrop:"(boolean|string)",keyboard:"boolean",focus:"boolean",show:"boolean"},Ct=function(){function t(t,e){this._config=this._getConfig(e),this._element=t,this._dialog=t.querySelector(".modal-dialog"),this._backdrop=null,this._isShown=!1,this._isBodyOverflowing=!1,this._ignoreBackdropClick=!1,this._isTransitioning=!1,this._scrollbarWidth=0}var e=t.prototype;return e.toggle=function(t){return this._isShown?this.hide():this.show(t)},e.show=function(t){var e=this;if(!this._isShown&&!this._isTransitioning){var n=o.default.Event(mt,{relatedTarget:t});o.default(this._element).trigger(n),n.isDefaultPrevented()||(this._isShown=!0,o.default(this._element).hasClass(dt)&&(this._isTransitioning=!0),this._checkScrollbar(),this._setScrollbar(),this._adjustDialog(),this._setEscapeEvent(),this._setResizeEvent(),o.default(this._element).on(vt,'[data-dismiss="modal"]',(function(t){return e.hide(t)})),o.default(this._dialog).on(bt,(function(){o.default(e._element).one("mouseup.dismiss.bs.modal",(function(t){o.default(t.target).is(e._element)&&(e._ignoreBackdropClick=!0)}))})),this._showBackdrop((function(){return e._showElement(t)})))}},e.hide=function(t){var e=this;if(t&&t.preventDefault(),this._isShown&&!this._isTransitioning){var n=o.default.Event("hide.bs.modal");if(o.default(this._element).trigger(n),this._isShown&&!n.isDefaultPrevented()){this._isShown=!1;var i=o.default(this._element).hasClass(dt);if(i&&(this._isTransitioning=!0),this._setEscapeEvent(),this._setResizeEvent(),o.default(document).off(pt),o.default(this._element).removeClass(ct),o.default(this._element).off(vt),o.default(this._dialog).off(bt),i){var a=d.getTransitionDurationFromElement(this._element);o.default(this._element).one(d.TRANSITION_END,(function(t){return e._hideModal(t)})).emulateTransitionEnd(a)}else this._hideModal()}}},e.dispose=function(){[window,this._element,this._dialog].forEach((function(t){return o.default(t).off(".bs.modal")})),o.default(document).off(pt),o.default.removeData(this._element,rt),this._config=null,this._element=null,this._dialog=null,this._backdrop=null,this._isShown=null,this._isBodyOverflowing=null,this._ignoreBackdropClick=null,this._isTransitioning=null,this._scrollbarWidth=null},e.handleUpdate=function(){this._adjustDialog()},e._getConfig=function(t){return t=r({},Tt,t),d.typeCheckConfig("modal",t,wt),t},e._triggerBackdropTransition=function(){var t=this,e=o.default.Event("hidePrevented.bs.modal");if(o.default(this._element).trigger(e),!e.isDefaultPrevented()){var n=this._element.scrollHeight>document.documentElement.clientHeight;n||(this._element.style.overflowY="hidden"),this._element.classList.add(ht);var i=d.getTransitionDurationFromElement(this._dialog);o.default(this._element).off(d.TRANSITION_END),o.default(this._element).one(d.TRANSITION_END,(function(){t._element.classList.remove(ht),n||o.default(t._element).one(d.TRANSITION_END,(function(){t._element.style.overflowY=""})).emulateTransitionEnd(t._element,i)})).emulateTransitionEnd(i),this._element.focus()}},e._showElement=function(t){var e=this,n=o.default(this._element).hasClass(dt),i=this._dialog?this._dialog.querySelector(".modal-body"):null;this._element.parentNode&&this._element.parentNode.nodeType===Node.ELEMENT_NODE||document.body.appendChild(this._element),this._element.style.display="block",this._element.removeAttribute("aria-hidden"),this._element.setAttribute("aria-modal",!0),this._element.setAttribute("role","dialog"),o.default(this._dialog).hasClass("modal-dialog-scrollable")&&i?i.scrollTop=0:this._element.scrollTop=0,n&&d.reflow(this._element),o.default(this._element).addClass(ct),this._config.focus&&this._enforceFocus();var a=o.default.Event("shown.bs.modal",{relatedTarget:t}),s=function(){e._config.focus&&e._element.focus(),e._isTransitioning=!1,o.default(e._element).trigger(a)};if(n){var l=d.getTransitionDurationFromElement(this._dialog);o.default(this._dialog).one(d.TRANSITION_END,s).emulateTransitionEnd(l)}else s()},e._enforceFocus=function(){var t=this;o.default(document).off(pt).on(pt,(function(e){document!==e.target&&t._element!==e.target&&0===o.default(t._element).has(e.target).length&&t._element.focus()}))},e._setEscapeEvent=function(){var t=this;this._isShown?o.default(this._element).on(yt,(function(e){t._config.keyboard&&27===e.which?(e.preventDefault(),t.hide()):t._config.keyboard||27!==e.which||t._triggerBackdropTransition()})):this._isShown||o.default(this._element).off(yt)},e._setResizeEvent=function(){var t=this;this._isShown?o.default(window).on(_t,(function(e){return t.handleUpdate(e)})):o.default(window).off(_t)},e._hideModal=function(){var t=this;this._element.style.display="none",this._element.setAttribute("aria-hidden",!0),this._element.removeAttribute("aria-modal"),this._element.removeAttribute("role"),this._isTransitioning=!1,this._showBackdrop((function(){o.default(document.body).removeClass(ft),t._resetAdjustments(),t._resetScrollbar(),o.default(t._element).trigger(gt)}))},e._removeBackdrop=function(){this._backdrop&&(o.default(this._backdrop).remove(),this._backdrop=null)},e._showBackdrop=function(t){var e=this,n=o.default(this._element).hasClass(dt)?dt:"";if(this._isShown&&this._config.backdrop){if(this._backdrop=document.createElement("div"),this._backdrop.className="modal-backdrop",n&&this._backdrop.classList.add(n),o.default(this._backdrop).appendTo(document.body),o.default(this._element).on(vt,(function(t){e._ignoreBackdropClick?e._ignoreBackdropClick=!1:t.target===t.currentTarget&&("static"===e._config.backdrop?e._triggerBackdropTransition():e.hide())})),n&&d.reflow(this._backdrop),o.default(this._backdrop).addClass(ct),!t)return;if(!n)return void t();var i=d.getTransitionDurationFromElement(this._backdrop);o.default(this._backdrop).one(d.TRANSITION_END,t).emulateTransitionEnd(i)}else if(!this._isShown&&this._backdrop){o.default(this._backdrop).removeClass(ct);var a=function(){e._removeBackdrop(),t&&t()};if(o.default(this._element).hasClass(dt)){var s=d.getTransitionDurationFromElement(this._backdrop);o.default(this._backdrop).one(d.TRANSITION_END,a).emulateTransitionEnd(s)}else a()}else t&&t()},e._adjustDialog=function(){var t=this._element.scrollHeight>document.documentElement.clientHeight;!this._isBodyOverflowing&&t&&(this._element.style.paddingLeft=this._scrollbarWidth+"px"),this._isBodyOverflowing&&!t&&(this._element.style.paddingRight=this._scrollbarWidth+"px")},e._resetAdjustments=function(){this._element.style.paddingLeft="",this._element.style.paddingRight=""},e._checkScrollbar=function(){var t=document.body.getBoundingClientRect();this._isBodyOverflowing=Math.round(t.left+t.right)<window.innerWidth,this._scrollbarWidth=this._getScrollbarWidth()},e._setScrollbar=function(){var t=this;if(this._isBodyOverflowing){var e=[].slice.call(document.querySelectorAll(Et)),n=[].slice.call(document.querySelectorAll(".sticky-top"));o.default(e).each((function(e,n){var i=n.style.paddingRight,a=o.default(n).css("padding-right");o.default(n).data("padding-right",i).css("padding-right",parseFloat(a)+t._scrollbarWidth+"px")})),o.default(n).each((function(e,n){var i=n.style.marginRight,a=o.default(n).css("margin-right");o.default(n).data("margin-right",i).css("margin-right",parseFloat(a)-t._scrollbarWidth+"px")}));var i=document.body.style.paddingRight,a=o.default(document.body).css("padding-right");o.default(document.body).data("padding-right",i).css("padding-right",parseFloat(a)+this._scrollbarWidth+"px")}o.default(document.body).addClass(ft)},e._resetScrollbar=function(){var t=[].slice.call(document.querySelectorAll(Et));o.default(t).each((function(t,e){var n=o.default(e).data("padding-right");o.default(e).removeData("padding-right"),e.style.paddingRight=n||""}));var e=[].slice.call(document.querySelectorAll(".sticky-top"));o.default(e).each((function(t,e){var n=o.default(e).data("margin-right");"undefined"!=typeof n&&o.default(e).css("margin-right",n).removeData("margin-right")}));var n=o.default(document.body).data("padding-right");o.default(document.body).removeData("padding-right"),document.body.style.paddingRight=n||""},e._getScrollbarWidth=function(){var t=document.createElement("div");t.className="modal-scrollbar-measure",document.body.appendChild(t);var e=t.getBoundingClientRect().width-t.clientWidth;return document.body.removeChild(t),e},t._jQueryInterface=function(e,n){return this.each((function(){var i=o.default(this).data(rt),a=r({},Tt,o.default(this).data(),"object"==typeof e&&e?e:{});if(i||(i=new t(this,a),o.default(this).data(rt,i)),"string"==typeof e){if("undefined"==typeof i[e])throw new TypeError('No method named "'+e+'"');i[e](n)}else a.show&&i.show(n)}))},l(t,null,[{key:"VERSION",get:function(){return"4.6.2"}},{key:"Default",get:function(){return Tt}}]),t}();o.default(document).on("click.bs.modal.data-api",'[data-toggle="modal"]',(function(t){var e,n=this,i=d.getSelectorFromElement(this);i&&(e=document.querySelector(i));var a=o.default(e).data(rt)?"toggle":r({},o.default(e).data(),o.default(this).data());"A"!==this.tagName&&"AREA"!==this.tagName||t.preventDefault();var s=o.default(e).one(mt,(function(t){t.isDefaultPrevented()||s.one(gt,(function(){o.default(n).is(":visible")&&n.focus()}))}));Ct._jQueryInterface.call(o.default(e),a,this)})),o.default.fn.modal=Ct._jQueryInterface,o.default.fn.modal.Constructor=Ct,o.default.fn.modal.noConflict=function(){return o.default.fn.modal=ut,Ct._jQueryInterface};var St=["background","cite","href","itemtype","longdesc","poster","src","xlink:href"],Nt=/^(?:(?:https?|mailto|ftp|tel|file|sms):|[^#&/:?]*(?:[#/?]|$))/i,Dt=/^data:(?:image\/(?:bmp|gif|jpeg|jpg|png|tiff|webp)|video\/(?:mpeg|mp4|ogg|webm)|audio\/(?:mp3|oga|ogg|opus));base64,[\d+/a-z]+=*$/i;function At(t,e,n){if(0===t.length)return t;if(n&&"function"==typeof n)return n(t);for(var i=(new window.DOMParser).parseFromString(t,"text/html"),o=Object.keys(e),a=[].slice.call(i.body.querySelectorAll("*")),s=function(t,n){var i=a[t],s=i.nodeName.toLowerCase();if(-1===o.indexOf(i.nodeName.toLowerCase()))return i.parentNode.removeChild(i),"continue";var l=[].slice.call(i.attributes),r=[].concat(e["*"]||[],e[s]||[]);l.forEach((function(t){(function(t,e){var n=t.nodeName.toLowerCase();if(-1!==e.indexOf(n))return-1===St.indexOf(n)||Boolean(Nt.test(t.nodeValue)||Dt.test(t.nodeValue));for(var i=e.filter((function(t){return t instanceof RegExp})),o=0,a=i.length;o<a;o++)if(i[o].test(n))return!0;return!1})(t,r)||i.removeAttribute(t.nodeName)}))},l=0,r=a.length;l<r;l++)s(l);return i.body.innerHTML}var It="tooltip",kt="bs.tooltip",Ot=o.default.fn.tooltip,jt=new RegExp("(^|\\s)bs-tooltip\\S+","g"),Pt=["sanitize","whiteList","sanitizeFn"],Lt="fade",Rt="show",xt="show",qt="out",Ft="hover",Qt="focus",Bt={AUTO:"auto",TOP:"top",RIGHT:"right",BOTTOM:"bottom",LEFT:"left"},Ht={animation:!0,template:'<div class="tooltip" role="tooltip"><div class="arrow"></div><div class="tooltip-inner"></div></div>',trigger:"hover focus",title:"",delay:0,html:!1,selector:!1,placement:"top",offset:0,container:!1,fallbackPlacement:"flip",boundary:"scrollParent",customClass:"",sanitize:!0,sanitizeFn:null,whiteList:{"*":["class","dir","id","lang","role",/^aria-[\w-]*$/i],a:["target","href","title","rel"],area:[],b:[],br:[],col:[],code:[],div:[],em:[],hr:[],h1:[],h2:[],h3:[],h4:[],h5:[],h6:[],i:[],img:["src","srcset","alt","title","width","height"],li:[],ol:[],p:[],pre:[],s:[],small:[],span:[],sub:[],sup:[],strong:[],u:[],ul:[]},popperConfig:null},Ut={animation:"boolean",template:"string",title:"(string|element|function)",trigger:"string",delay:"(number|object)",html:"boolean",selector:"(string|boolean)",placement:"(string|function)",offset:"(number|string|function)",container:"(string|element|boolean)",fallbackPlacement:"(string|array)",boundary:"(string|element)",customClass:"(string|function)",sanitize:"boolean",sanitizeFn:"(null|function)",whiteList:"object",popperConfig:"(null|object)"},Mt={HIDE:"hide.bs.tooltip",HIDDEN:"hidden.bs.tooltip",SHOW:"show.bs.tooltip",SHOWN:"shown.bs.tooltip",INSERTED:"inserted.bs.tooltip",CLICK:"click.bs.tooltip",FOCUSIN:"focusin.bs.tooltip",FOCUSOUT:"focusout.bs.tooltip",MOUSEENTER:"mouseenter.bs.tooltip",MOUSELEAVE:"mouseleave.bs.tooltip"},Wt=function(){function t(t,e){if("undefined"==typeof a.default)throw new TypeError("Bootstrap's tooltips require Popper (https://popper.js.org)");this._isEnabled=!0,this._timeout=0,this._hoverState="",this._activeTrigger={},this._popper=null,this.element=t,this.config=this._getConfig(e),this.tip=null,this._setListeners()}var e=t.prototype;return e.enable=function(){this._isEnabled=!0},e.disable=function(){this._isEnabled=!1},e.toggleEnabled=function(){this._isEnabled=!this._isEnabled},e.toggle=function(t){if(this._isEnabled)if(t){var e=this.constructor.DATA_KEY,n=o.default(t.currentTarget).data(e);n||(n=new this.constructor(t.currentTarget,this._getDelegateConfig()),o.default(t.currentTarget).data(e,n)),n._activeTrigger.click=!n._activeTrigger.click,n._isWithActiveTrigger()?n._enter(null,n):n._leave(null,n)}else{if(o.default(this.getTipElement()).hasClass(Rt))return void this._leave(null,this);this._enter(null,this)}},e.dispose=function(){clearTimeout(this._timeout),o.default.removeData(this.element,this.constructor.DATA_KEY),o.default(this.element).off(this.constructor.EVENT_KEY),o.default(this.element).closest(".modal").off("hide.bs.modal",this._hideModalHandler),this.tip&&o.default(this.tip).remove(),this._isEnabled=null,this._timeout=null,this._hoverState=null,this._activeTrigger=null,this._popper&&this._popper.destroy(),this._popper=null,this.element=null,this.config=null,this.tip=null},e.show=function(){var t=this;if("none"===o.default(this.element).css("display"))throw new Error("Please use show on visible elements");var e=o.default.Event(this.constructor.Event.SHOW);if(this.isWithContent()&&this._isEnabled){o.default(this.element).trigger(e);var n=d.findShadowRoot(this.element),i=o.default.contains(null!==n?n:this.element.ownerDocument.documentElement,this.element);if(e.isDefaultPrevented()||!i)return;var s=this.getTipElement(),l=d.getUID(this.constructor.NAME);s.setAttribute("id",l),this.element.setAttribute("aria-describedby",l),this.setContent(),this.config.animation&&o.default(s).addClass(Lt);var r="function"==typeof this.config.placement?this.config.placement.call(this,s,this.element):this.config.placement,u=this._getAttachment(r);this.addAttachmentClass(u);var f=this._getContainer();o.default(s).data(this.constructor.DATA_KEY,this),o.default.contains(this.element.ownerDocument.documentElement,this.tip)||o.default(s).appendTo(f),o.default(this.element).trigger(this.constructor.Event.INSERTED),this._popper=new a.default(this.element,s,this._getPopperConfig(u)),o.default(s).addClass(Rt),o.default(s).addClass(this.config.customClass),"ontouchstart"in document.documentElement&&o.default(document.body).children().on("mouseover",null,o.default.noop);var c=function(){t.config.animation&&t._fixTransition();var e=t._hoverState;t._hoverState=null,o.default(t.element).trigger(t.constructor.Event.SHOWN),e===qt&&t._leave(null,t)};if(o.default(this.tip).hasClass(Lt)){var h=d.getTransitionDurationFromElement(this.tip);o.default(this.tip).one(d.TRANSITION_END,c).emulateTransitionEnd(h)}else c()}},e.hide=function(t){var e=this,n=this.getTipElement(),i=o.default.Event(this.constructor.Event.HIDE),a=function(){e._hoverState!==xt&&n.parentNode&&n.parentNode.removeChild(n),e._cleanTipClass(),e.element.removeAttribute("aria-describedby"),o.default(e.element).trigger(e.constructor.Event.HIDDEN),null!==e._popper&&e._popper.destroy(),t&&t()};if(o.default(this.element).trigger(i),!i.isDefaultPrevented()){if(o.default(n).removeClass(Rt),"ontouchstart"in document.documentElement&&o.default(document.body).children().off("mouseover",null,o.default.noop),this._activeTrigger.click=!1,this._activeTrigger.focus=!1,this._activeTrigger.hover=!1,o.default(this.tip).hasClass(Lt)){var s=d.getTransitionDurationFromElement(n);o.default(n).one(d.TRANSITION_END,a).emulateTransitionEnd(s)}else a();this._hoverState=""}},e.update=function(){null!==this._popper&&this._popper.scheduleUpdate()},e.isWithContent=function(){return Boolean(this.getTitle())},e.addAttachmentClass=function(t){o.default(this.getTipElement()).addClass("bs-tooltip-"+t)},e.getTipElement=function(){return this.tip=this.tip||o.default(this.config.template)[0],this.tip},e.setContent=function(){var t=this.getTipElement();this.setElementContent(o.default(t.querySelectorAll(".tooltip-inner")),this.getTitle()),o.default(t).removeClass("fade show")},e.setElementContent=function(t,e){"object"!=typeof e||!e.nodeType&&!e.jquery?this.config.html?(this.config.sanitize&&(e=At(e,this.config.whiteList,this.config.sanitizeFn)),t.html(e)):t.text(e):this.config.html?o.default(e).parent().is(t)||t.empty().append(e):t.text(o.default(e).text())},e.getTitle=function(){var t=this.element.getAttribute("data-original-title");return t||(t="function"==typeof this.config.title?this.config.title.call(this.element):this.config.title),t},e._getPopperConfig=function(t){var e=this;return r({},{placement:t,modifiers:{offset:this._getOffset(),flip:{behavior:this.config.fallbackPlacement},arrow:{element:".arrow"},preventOverflow:{boundariesElement:this.config.boundary}},onCreate:function(t){t.originalPlacement!==t.placement&&e._handlePopperPlacementChange(t)},onUpdate:function(t){return e._handlePopperPlacementChange(t)}},this.config.popperConfig)},e._getOffset=function(){var t=this,e={};return"function"==typeof this.config.offset?e.fn=function(e){return e.offsets=r({},e.offsets,t.config.offset(e.offsets,t.element)),e}:e.offset=this.config.offset,e},e._getContainer=function(){return!1===this.config.container?document.body:d.isElement(this.config.container)?o.default(this.config.container):o.default(document).find(this.config.container)},e._getAttachment=function(t){return Bt[t.toUpperCase()]},e._setListeners=function(){var t=this;this.config.trigger.split(" ").forEach((function(e){if("click"===e)o.default(t.element).on(t.constructor.Event.CLICK,t.config.selector,(function(e){return t.toggle(e)}));else if("manual"!==e){var n=e===Ft?t.constructor.Event.MOUSEENTER:t.constructor.Event.FOCUSIN,i=e===Ft?t.constructor.Event.MOUSELEAVE:t.constructor.Event.FOCUSOUT;o.default(t.element).on(n,t.config.selector,(function(e){return t._enter(e)})).on(i,t.config.selector,(function(e){return t._leave(e)}))}})),this._hideModalHandler=function(){t.element&&t.hide()},o.default(this.element).closest(".modal").on("hide.bs.modal",this._hideModalHandler),this.config.selector?this.config=r({},this.config,{trigger:"manual",selector:""}):this._fixTitle()},e._fixTitle=function(){var t=typeof this.element.getAttribute("data-original-title");(this.element.getAttribute("title")||"string"!==t)&&(this.element.setAttribute("data-original-title",this.element.getAttribute("title")||""),this.element.setAttribute("title",""))},e._enter=function(t,e){var n=this.constructor.DATA_KEY;(e=e||o.default(t.currentTarget).data(n))||(e=new this.constructor(t.currentTarget,this._getDelegateConfig()),o.default(t.currentTarget).data(n,e)),t&&(e._activeTrigger["focusin"===t.type?Qt:Ft]=!0),o.default(e.getTipElement()).hasClass(Rt)||e._hoverState===xt?e._hoverState=xt:(clearTimeout(e._timeout),e._hoverState=xt,e.config.delay&&e.config.delay.show?e._timeout=setTimeout((function(){e._hoverState===xt&&e.show()}),e.config.delay.show):e.show())},e._leave=function(t,e){var n=this.constructor.DATA_KEY;(e=e||o.default(t.currentTarget).data(n))||(e=new this.constructor(t.currentTarget,this._getDelegateConfig()),o.default(t.currentTarget).data(n,e)),t&&(e._activeTrigger["focusout"===t.type?Qt:Ft]=!1),e._isWithActiveTrigger()||(clearTimeout(e._timeout),e._hoverState=qt,e.config.delay&&e.config.delay.hide?e._timeout=setTimeout((function(){e._hoverState===qt&&e.hide()}),e.config.delay.hide):e.hide())},e._isWithActiveTrigger=function(){for(var t in this._activeTrigger)if(this._activeTrigger[t])return!0;return!1},e._getConfig=function(t){var e=o.default(this.element).data();return Object.keys(e).forEach((function(t){-1!==Pt.indexOf(t)&&delete e[t]})),"number"==typeof(t=r({},this.constructor.Default,e,"object"==typeof t&&t?t:{})).delay&&(t.delay={show:t.delay,hide:t.delay}),"number"==typeof t.title&&(t.title=t.title.toString()),"number"==typeof t.content&&(t.content=t.content.toString()),d.typeCheckConfig(It,t,this.constructor.DefaultType),t.sanitize&&(t.template=At(t.template,t.whiteList,t.sanitizeFn)),t},e._getDelegateConfig=function(){var t={};if(this.config)for(var e in this.config)this.constructor.Default[e]!==this.config[e]&&(t[e]=this.config[e]);return t},e._cleanTipClass=function(){var t=o.default(this.getTipElement()),e=t.attr("class").match(jt);null!==e&&e.length&&t.removeClass(e.join(""))},e._handlePopperPlacementChange=function(t){this.tip=t.instance.popper,this._cleanTipClass(),this.addAttachmentClass(this._getAttachment(t.placement))},e._fixTransition=function(){var t=this.getTipElement(),e=this.config.animation;null===t.getAttribute("x-placement")&&(o.default(t).removeClass(Lt),this.config.animation=!1,this.hide(),this.show(),this.config.animation=e)},t._jQueryInterface=function(e){return this.each((function(){var n=o.default(this),i=n.data(kt),a="object"==typeof e&&e;if((i||!/dispose|hide/.test(e))&&(i||(i=new t(this,a),n.data(kt,i)),"string"==typeof e)){if("undefined"==typeof i[e])throw new TypeError('No method named "'+e+'"');i[e]()}}))},l(t,null,[{key:"VERSION",get:function(){return"4.6.2"}},{key:"Default",get:function(){return Ht}},{key:"NAME",get:function(){return It}},{key:"DATA_KEY",get:function(){return kt}},{key:"Event",get:function(){return Mt}},{key:"EVENT_KEY",get:function(){return".bs.tooltip"}},{key:"DefaultType",get:function(){return Ut}}]),t}();o.default.fn.tooltip=Wt._jQueryInterface,o.default.fn.tooltip.Constructor=Wt,o.default.fn.tooltip.noConflict=function(){return o.default.fn.tooltip=Ot,Wt._jQueryInterface};var Vt="bs.popover",zt=o.default.fn.popover,Kt=new RegExp("(^|\\s)bs-popover\\S+","g"),Xt=r({},Wt.Default,{placement:"right",trigger:"click",content:"",template:'<div class="popover" role="tooltip"><div class="arrow"></div><h3 class="popover-header"></h3><div class="popover-body"></div></div>'}),Yt=r({},Wt.DefaultType,{content:"(string|element|function)"}),$t={HIDE:"hide.bs.popover",HIDDEN:"hidden.bs.popover",SHOW:"show.bs.popover",SHOWN:"shown.bs.popover",INSERTED:"inserted.bs.popover",CLICK:"click.bs.popover",FOCUSIN:"focusin.bs.popover",FOCUSOUT:"focusout.bs.popover",MOUSEENTER:"mouseenter.bs.popover",MOUSELEAVE:"mouseleave.bs.popover"},Jt=function(t){var e,n;function i(){return t.apply(this,arguments)||this}n=t,(e=i).prototype=Object.create(n.prototype),e.prototype.constructor=e,u(e,n);var a=i.prototype;return a.isWithContent=function(){return this.getTitle()||this._getContent()},a.addAttachmentClass=function(t){o.default(this.getTipElement()).addClass("bs-popover-"+t)},a.getTipElement=function(){return this.tip=this.tip||o.default(this.config.template)[0],this.tip},a.setContent=function(){var t=o.default(this.getTipElement());this.setElementContent(t.find(".popover-header"),this.getTitle());var e=this._getContent();"function"==typeof e&&(e=e.call(this.element)),this.setElementContent(t.find(".popover-body"),e),t.removeClass("fade show")},a._getContent=function(){return this.element.getAttribute("data-content")||this.config.content},a._cleanTipClass=function(){var t=o.default(this.getTipElement()),e=t.attr("class").match(Kt);null!==e&&e.length>0&&t.removeClass(e.join(""))},i._jQueryInterface=function(t){return this.each((function(){var e=o.default(this).data(Vt),n="object"==typeof t?t:null;if((e||!/dispose|hide/.test(t))&&(e||(e=new i(this,n),o.default(this).data(Vt,e)),"string"==typeof t)){if("undefined"==typeof e[t])throw new TypeError('No method named "'+t+'"');e[t]()}}))},l(i,null,[{key:"VERSION",get:function(){return"4.6.2"}},{key:"Default",get:function(){return Xt}},{key:"NAME",get:function(){return"popover"}},{key:"DATA_KEY",get:function(){return Vt}},{key:"Event",get:function(){return $t}},{key:"EVENT_KEY",get:function(){return".bs.popover"}},{key:"DefaultType",get:function(){return Yt}}]),i}(Wt);o.default.fn.popover=Jt._jQueryInterface,o.default.fn.popover.Constructor=Jt,o.default.fn.popover.noConflict=function(){return o.default.fn.popover=zt,Jt._jQueryInterface};var Gt="scrollspy",Zt="bs.scrollspy",te=o.default.fn[Gt],ee="active",ne="position",ie=".nav, .list-group",oe={offset:10,method:"auto",target:""},ae={offset:"number",method:"string",target:"(string|element)"},se=function(){function t(t,e){var n=this;this._element=t,this._scrollElement="BODY"===t.tagName?window:t,this._config=this._getConfig(e),this._selector=this._config.target+" .nav-link,"+this._config.target+" .list-group-item,"+this._config.target+" .dropdown-item",this._offsets=[],this._targets=[],this._activeTarget=null,this._scrollHeight=0,o.default(this._scrollElement).on("scroll.bs.scrollspy",(function(t){return n._process(t)})),this.refresh(),this._process()}var e=t.prototype;return e.refresh=function(){var t=this,e=this._scrollElement===this._scrollElement.window?"offset":ne,n="auto"===this._config.method?e:this._config.method,i=n===ne?this._getScrollTop():0;this._offsets=[],this._targets=[],this._scrollHeight=this._getScrollHeight(),[].slice.call(document.querySelectorAll(this._selector)).map((function(t){var e,a=d.getSelectorFromElement(t);if(a&&(e=document.querySelector(a)),e){var s=e.getBoundingClientRect();if(s.width||s.height)return[o.default(e)[n]().top+i,a]}return null})).filter(Boolean).sort((function(t,e){return t[0]-e[0]})).forEach((function(e){t._offsets.push(e[0]),t._targets.push(e[1])}))},e.dispose=function(){o.default.removeData(this._element,Zt),o.default(this._scrollElement).off(".bs.scrollspy"),this._element=null,this._scrollElement=null,this._config=null,this._selector=null,this._offsets=null,this._targets=null,this._activeTarget=null,this._scrollHeight=null},e._getConfig=function(t){if("string"!=typeof(t=r({},oe,"object"==typeof t&&t?t:{})).target&&d.isElement(t.target)){var e=o.default(t.target).attr("id");e||(e=d.getUID(Gt),o.default(t.target).attr("id",e)),t.target="#"+e}return d.typeCheckConfig(Gt,t,ae),t},e._getScrollTop=function(){return this._scrollElement===window?this._scrollElement.pageYOffset:this._scrollElement.scrollTop},e._getScrollHeight=function(){return this._scrollElement.scrollHeight||Math.max(document.body.scrollHeight,document.documentElement.scrollHeight)},e._getOffsetHeight=function(){return this._scrollElement===window?window.innerHeight:this._scrollElement.getBoundingClientRect().height},e._process=function(){var t=this._getScrollTop()+this._config.offset,e=this._getScrollHeight(),n=this._config.offset+e-this._getOffsetHeight();if(this._scrollHeight!==e&&this.refresh(),t>=n){var i=this._targets[this._targets.length-1];this._activeTarget!==i&&this._activate(i)}else{if(this._activeTarget&&t<this._offsets[0]&&this._offsets[0]>0)return this._activeTarget=null,void this._clear();for(var o=this._offsets.length;o--;)this._activeTarget!==this._targets[o]&&t>=this._offsets[o]&&("undefined"==typeof this._offsets[o+1]||t<this._offsets[o+1])&&this._activate(this._targets[o])}},e._activate=function(t){this._activeTarget=t,this._clear();var e=this._selector.split(",").map((function(e){return e+'[data-target="'+t+'"],'+e+'[href="'+t+'"]'})),n=o.default([].slice.call(document.querySelectorAll(e.join(","))));n.hasClass("dropdown-item")?(n.closest(".dropdown").find(".dropdown-toggle").addClass(ee),n.addClass(ee)):(n.addClass(ee),n.parents(ie).prev(".nav-link, .list-group-item").addClass(ee),n.parents(ie).prev(".nav-item").children(".nav-link").addClass(ee)),o.default(this._scrollElement).trigger("activate.bs.scrollspy",{relatedTarget:t})},e._clear=function(){[].slice.call(document.querySelectorAll(this._selector)).filter((function(t){return t.classList.contains(ee)})).forEach((function(t){return t.classList.remove(ee)}))},t._jQueryInterface=function(e){return this.each((function(){var n=o.default(this).data(Zt);if(n||(n=new t(this,"object"==typeof e&&e),o.default(this).data(Zt,n)),"string"==typeof e){if("undefined"==typeof n[e])throw new TypeError('No method named "'+e+'"');n[e]()}}))},l(t,null,[{key:"VERSION",get:function(){return"4.6.2"}},{key:"Default",get:function(){return oe}}]),t}();o.default(window).on("load.bs.scrollspy.data-api",(function(){for(var t=[].slice.call(document.querySelectorAll('[data-spy="scroll"]')),e=t.length;e--;){var n=o.default(t[e]);se._jQueryInterface.call(n,n.data())}})),o.default.fn[Gt]=se._jQueryInterface,o.default.fn[Gt].Constructor=se,o.default.fn[Gt].noConflict=function(){return o.default.fn[Gt]=te,se._jQueryInterface};var le="bs.tab",re=o.default.fn.tab,ue="active",fe="fade",de="show",ce=".active",he="> li > .active",ge=function(){function t(t){this._element=t}var e=t.prototype;return e.show=function(){var t=this;if(!(this._element.parentNode&&this._element.parentNode.nodeType===Node.ELEMENT_NODE&&o.default(this._element).hasClass(ue)||o.default(this._element).hasClass("disabled")||this._element.hasAttribute("disabled"))){var e,n,i=o.default(this._element).closest(".nav, .list-group")[0],a=d.getSelectorFromElement(this._element);if(i){var s="UL"===i.nodeName||"OL"===i.nodeName?he:ce;n=(n=o.default.makeArray(o.default(i).find(s)))[n.length-1]}var l=o.default.Event("hide.bs.tab",{relatedTarget:this._element}),r=o.default.Event("show.bs.tab",{relatedTarget:n});if(n&&o.default(n).trigger(l),o.default(this._element).trigger(r),!r.isDefaultPrevented()&&!l.isDefaultPrevented()){a&&(e=document.querySelector(a)),this._activate(this._element,i);var u=function(){var e=o.default.Event("hidden.bs.tab",{relatedTarget:t._element}),i=o.default.Event("shown.bs.tab",{relatedTarget:n});o.default(n).trigger(e),o.default(t._element).trigger(i)};e?this._activate(e,e.parentNode,u):u()}}},e.dispose=function(){o.default.removeData(this._element,le),this._element=null},e._activate=function(t,e,n){var i=this,a=(!e||"UL"!==e.nodeName&&"OL"!==e.nodeName?o.default(e).children(ce):o.default(e).find(he))[0],s=n&&a&&o.default(a).hasClass(fe),l=function(){return i._transitionComplete(t,a,n)};if(a&&s){var r=d.getTransitionDurationFromElement(a);o.default(a).removeClass(de).one(d.TRANSITION_END,l).emulateTransitionEnd(r)}else l()},e._transitionComplete=function(t,e,n){if(e){o.default(e).removeClass(ue);var i=o.default(e.parentNode).find("> .dropdown-menu .active")[0];i&&o.default(i).removeClass(ue),"tab"===e.getAttribute("role")&&e.setAttribute("aria-selected",!1)}o.default(t).addClass(ue),"tab"===t.getAttribute("role")&&t.setAttribute("aria-selected",!0),d.reflow(t),t.classList.contains(fe)&&t.classList.add(de);var a=t.parentNode;if(a&&"LI"===a.nodeName&&(a=a.parentNode),a&&o.default(a).hasClass("dropdown-menu")){var s=o.default(t).closest(".dropdown")[0];if(s){var l=[].slice.call(s.querySelectorAll(".dropdown-toggle"));o.default(l).addClass(ue)}t.setAttribute("aria-expanded",!0)}n&&n()},t._jQueryInterface=function(e){return this.each((function(){var n=o.default(this),i=n.data(le);if(i||(i=new t(this),n.data(le,i)),"string"==typeof e){if("undefined"==typeof i[e])throw new TypeError('No method named "'+e+'"');i[e]()}}))},l(t,null,[{key:"VERSION",get:function(){return"4.6.2"}}]),t}();o.default(document).on("click.bs.tab.data-api",'[data-toggle="tab"], [data-toggle="pill"], [data-toggle="list"]',(function(t){t.preventDefault(),ge._jQueryInterface.call(o.default(this),"show")})),o.default.fn.tab=ge._jQueryInterface,o.default.fn.tab.Constructor=ge,o.default.fn.tab.noConflict=function(){return o.default.fn.tab=re,ge._jQueryInterface};var me="bs.toast",pe=o.default.fn.toast,_e="hide",ve="show",ye="showing",be="click.dismiss.bs.toast",Ee={animation:!0,autohide:!0,delay:500},Te={animation:"boolean",autohide:"boolean",delay:"number"},we=function(){function t(t,e){this._element=t,this._config=this._getConfig(e),this._timeout=null,this._setListeners()}var e=t.prototype;return e.show=function(){var t=this,e=o.default.Event("show.bs.toast");if(o.default(this._element).trigger(e),!e.isDefaultPrevented()){this._clearTimeout(),this._config.animation&&this._element.classList.add("fade");var n=function(){t._element.classList.remove(ye),t._element.classList.add(ve),o.default(t._element).trigger("shown.bs.toast"),t._config.autohide&&(t._timeout=setTimeout((function(){t.hide()}),t._config.delay))};if(this._element.classList.remove(_e),d.reflow(this._element),this._element.classList.add(ye),this._config.animation){var i=d.getTransitionDurationFromElement(this._element);o.default(this._element).one(d.TRANSITION_END,n).emulateTransitionEnd(i)}else n()}},e.hide=function(){if(this._element.classList.contains(ve)){var t=o.default.Event("hide.bs.toast");o.default(this._element).trigger(t),t.isDefaultPrevented()||this._close()}},e.dispose=function(){this._clearTimeout(),this._element.classList.contains(ve)&&this._element.classList.remove(ve),o.default(this._element).off(be),o.default.removeData(this._element,me),this._element=null,this._config=null},e._getConfig=function(t){return t=r({},Ee,o.default(this._element).data(),"object"==typeof t&&t?t:{}),d.typeCheckConfig("toast",t,this.constructor.DefaultType),t},e._setListeners=function(){var t=this;o.default(this._element).on(be,'[data-dismiss="toast"]',(function(){return t.hide()}))},e._close=function(){var t=this,e=function(){t._element.classList.add(_e),o.default(t._element).trigger("hidden.bs.toast")};if(this._element.classList.remove(ve),this._config.animation){var n=d.getTransitionDurationFromElement(this._element);o.default(this._element).one(d.TRANSITION_END,e).emulateTransitionEnd(n)}else e()},e._clearTimeout=function(){clearTimeout(this._timeout),this._timeout=null},t._jQueryInterface=function(e){return this.each((function(){var n=o.default(this),i=n.data(me);if(i||(i=new t(this,"object"==typeof e&&e),n.data(me,i)),"string"==typeof e){if("undefined"==typeof i[e])throw new TypeError('No method named "'+e+'"');i[e](this)}}))},l(t,null,[{key:"VERSION",get:function(){return"4.6.2"}},{key:"DefaultType",get:function(){return Te}},{key:"Default",get:function(){return Ee}}]),t}();o.default.fn.toast=we._jQueryInterface,o.default.fn.toast.Constructor=we,o.default.fn.toast.noConflict=function(){return o.default.fn.toast=pe,we._jQueryInterface},t.Alert=g,t.Button=E,t.Carousel=P,t.Collapse=V,t.Dropdown=lt,t.Modal=Ct,t.Popover=Jt,t.Scrollspy=se,t.Tab=ge,t.Toast=we,t.Tooltip=Wt,t.Util=d,Object.defineProperty(t,"__esModule",{value:!0})}));
//# sourceMappingURL=bootstrap.min.js.map
/**
 * Owl Carousel v2.3.4
 * Copyright 2013-2018 David Deutsch
 * Licensed under: SEE LICENSE IN https://github.com/OwlCarousel2/OwlCarousel2/blob/master/LICENSE
 */
!function(a,b,c,d){function e(b,c){this.settings=null,this.options=a.extend({},e.Defaults,c),this.$element=a(b),this._handlers={},this._plugins={},this._supress={},this._current=null,this._speed=null,this._coordinates=[],this._breakpoint=null,this._width=null,this._items=[],this._clones=[],this._mergers=[],this._widths=[],this._invalidated={},this._pipe=[],this._drag={time:null,target:null,pointer:null,stage:{start:null,current:null},direction:null},this._states={current:{},tags:{initializing:["busy"],animating:["busy"],dragging:["interacting"]}},a.each(["onResize","onThrottledResize"],a.proxy(function(b,c){this._handlers[c]=a.proxy(this[c],this)},this)),a.each(e.Plugins,a.proxy(function(a,b){this._plugins[a.charAt(0).toLowerCase()+a.slice(1)]=new b(this)},this)),a.each(e.Workers,a.proxy(function(b,c){this._pipe.push({filter:c.filter,run:a.proxy(c.run,this)})},this)),this.setup(),this.initialize()}e.Defaults={items:3,loop:!1,center:!1,rewind:!1,checkVisibility:!0,mouseDrag:!0,touchDrag:!0,pullDrag:!0,freeDrag:!1,margin:0,stagePadding:0,merge:!1,mergeFit:!0,autoWidth:!1,startPosition:0,rtl:!1,smartSpeed:250,fluidSpeed:!1,dragEndSpeed:!1,responsive:{},responsiveRefreshRate:200,responsiveBaseElement:b,fallbackEasing:"swing",slideTransition:"",info:!1,nestedItemSelector:!1,itemElement:"div",stageElement:"div",refreshClass:"owl-refresh",loadedClass:"owl-loaded",loadingClass:"owl-loading",rtlClass:"owl-rtl",responsiveClass:"owl-responsive",dragClass:"owl-drag",itemClass:"owl-item",stageClass:"owl-stage",stageOuterClass:"owl-stage-outer",grabClass:"owl-grab"},e.Width={Default:"default",Inner:"inner",Outer:"outer"},e.Type={Event:"event",State:"state"},e.Plugins={},e.Workers=[{filter:["width","settings"],run:function(){this._width=this.$element.width()}},{filter:["width","items","settings"],run:function(a){a.current=this._items&&this._items[this.relative(this._current)]}},{filter:["items","settings"],run:function(){this.$stage.children(".cloned").remove()}},{filter:["width","items","settings"],run:function(a){var b=this.settings.margin||"",c=!this.settings.autoWidth,d=this.settings.rtl,e={width:"auto","margin-left":d?b:"","margin-right":d?"":b};!c&&this.$stage.children().css(e),a.css=e}},{filter:["width","items","settings"],run:function(a){var b=(this.width()/this.settings.items).toFixed(3)-this.settings.margin,c=null,d=this._items.length,e=!this.settings.autoWidth,f=[];for(a.items={merge:!1,width:b};d--;)c=this._mergers[d],c=this.settings.mergeFit&&Math.min(c,this.settings.items)||c,a.items.merge=c>1||a.items.merge,f[d]=e?b*c:this._items[d].width();this._widths=f}},{filter:["items","settings"],run:function(){var b=[],c=this._items,d=this.settings,e=Math.max(2*d.items,4),f=2*Math.ceil(c.length/2),g=d.loop&&c.length?d.rewind?e:Math.max(e,f):0,h="",i="";for(g/=2;g>0;)b.push(this.normalize(b.length/2,!0)),h+=c[b[b.length-1]][0].outerHTML,b.push(this.normalize(c.length-1-(b.length-1)/2,!0)),i=c[b[b.length-1]][0].outerHTML+i,g-=1;this._clones=b,a(h).addClass("cloned").appendTo(this.$stage),a(i).addClass("cloned").prependTo(this.$stage)}},{filter:["width","items","settings"],run:function(){for(var a=this.settings.rtl?1:-1,b=this._clones.length+this._items.length,c=-1,d=0,e=0,f=[];++c<b;)d=f[c-1]||0,e=this._widths[this.relative(c)]+this.settings.margin,f.push(d+e*a);this._coordinates=f}},{filter:["width","items","settings"],run:function(){var a=this.settings.stagePadding,b=this._coordinates,c={width:Math.ceil(Math.abs(b[b.length-1]))+2*a,"padding-left":a||"","padding-right":a||""};this.$stage.css(c)}},{filter:["width","items","settings"],run:function(a){var b=this._coordinates.length,c=!this.settings.autoWidth,d=this.$stage.children();if(c&&a.items.merge)for(;b--;)a.css.width=this._widths[this.relative(b)],d.eq(b).css(a.css);else c&&(a.css.width=a.items.width,d.css(a.css))}},{filter:["items"],run:function(){this._coordinates.length<1&&this.$stage.removeAttr("style")}},{filter:["width","items","settings"],run:function(a){a.current=a.current?this.$stage.children().index(a.current):0,a.current=Math.max(this.minimum(),Math.min(this.maximum(),a.current)),this.reset(a.current)}},{filter:["position"],run:function(){this.animate(this.coordinates(this._current))}},{filter:["width","position","items","settings"],run:function(){var a,b,c,d,e=this.settings.rtl?1:-1,f=2*this.settings.stagePadding,g=this.coordinates(this.current())+f,h=g+this.width()*e,i=[];for(c=0,d=this._coordinates.length;c<d;c++)a=this._coordinates[c-1]||0,b=Math.abs(this._coordinates[c])+f*e,(this.op(a,"<=",g)&&this.op(a,">",h)||this.op(b,"<",g)&&this.op(b,">",h))&&i.push(c);this.$stage.children(".active").removeClass("active"),this.$stage.children(":eq("+i.join("), :eq(")+")").addClass("active"),this.$stage.children(".center").removeClass("center"),this.settings.center&&this.$stage.children().eq(this.current()).addClass("center")}}],e.prototype.initializeStage=function(){this.$stage=this.$element.find("."+this.settings.stageClass),this.$stage.length||(this.$element.addClass(this.options.loadingClass),this.$stage=a("<"+this.settings.stageElement+">",{class:this.settings.stageClass}).wrap(a("<div/>",{class:this.settings.stageOuterClass})),this.$element.append(this.$stage.parent()))},e.prototype.initializeItems=function(){var b=this.$element.find(".owl-item");if(b.length)return this._items=b.get().map(function(b){return a(b)}),this._mergers=this._items.map(function(){return 1}),void this.refresh();this.replace(this.$element.children().not(this.$stage.parent())),this.isVisible()?this.refresh():this.invalidate("width"),this.$element.removeClass(this.options.loadingClass).addClass(this.options.loadedClass)},e.prototype.initialize=function(){if(this.enter("initializing"),this.trigger("initialize"),this.$element.toggleClass(this.settings.rtlClass,this.settings.rtl),this.settings.autoWidth&&!this.is("pre-loading")){var a,b,c;a=this.$element.find("img"),b=this.settings.nestedItemSelector?"."+this.settings.nestedItemSelector:d,c=this.$element.children(b).width(),a.length&&c<=0&&this.preloadAutoWidthImages(a)}this.initializeStage(),this.initializeItems(),this.registerEventHandlers(),this.leave("initializing"),this.trigger("initialized")},e.prototype.isVisible=function(){return!this.settings.checkVisibility||this.$element.is(":visible")},e.prototype.setup=function(){var b=this.viewport(),c=this.options.responsive,d=-1,e=null;c?(a.each(c,function(a){a<=b&&a>d&&(d=Number(a))}),e=a.extend({},this.options,c[d]),"function"==typeof e.stagePadding&&(e.stagePadding=e.stagePadding()),delete e.responsive,e.responsiveClass&&this.$element.attr("class",this.$element.attr("class").replace(new RegExp("("+this.options.responsiveClass+"-)\\S+\\s","g"),"$1"+d))):e=a.extend({},this.options),this.trigger("change",{property:{name:"settings",value:e}}),this._breakpoint=d,this.settings=e,this.invalidate("settings"),this.trigger("changed",{property:{name:"settings",value:this.settings}})},e.prototype.optionsLogic=function(){this.settings.autoWidth&&(this.settings.stagePadding=!1,this.settings.merge=!1)},e.prototype.prepare=function(b){var c=this.trigger("prepare",{content:b});return c.data||(c.data=a("<"+this.settings.itemElement+"/>").addClass(this.options.itemClass).append(b)),this.trigger("prepared",{content:c.data}),c.data},e.prototype.update=function(){for(var b=0,c=this._pipe.length,d=a.proxy(function(a){return this[a]},this._invalidated),e={};b<c;)(this._invalidated.all||a.grep(this._pipe[b].filter,d).length>0)&&this._pipe[b].run(e),b++;this._invalidated={},!this.is("valid")&&this.enter("valid")},e.prototype.width=function(a){switch(a=a||e.Width.Default){case e.Width.Inner:case e.Width.Outer:return this._width;default:return this._width-2*this.settings.stagePadding+this.settings.margin}},e.prototype.refresh=function(){this.enter("refreshing"),this.trigger("refresh"),this.setup(),this.optionsLogic(),this.$element.addClass(this.options.refreshClass),this.update(),this.$element.removeClass(this.options.refreshClass),this.leave("refreshing"),this.trigger("refreshed")},e.prototype.onThrottledResize=function(){b.clearTimeout(this.resizeTimer),this.resizeTimer=b.setTimeout(this._handlers.onResize,this.settings.responsiveRefreshRate)},e.prototype.onResize=function(){return!!this._items.length&&(this._width!==this.$element.width()&&(!!this.isVisible()&&(this.enter("resizing"),this.trigger("resize").isDefaultPrevented()?(this.leave("resizing"),!1):(this.invalidate("width"),this.refresh(),this.leave("resizing"),void this.trigger("resized")))))},e.prototype.registerEventHandlers=function(){a.support.transition&&this.$stage.on(a.support.transition.end+".owl.core",a.proxy(this.onTransitionEnd,this)),!1!==this.settings.responsive&&this.on(b,"resize",this._handlers.onThrottledResize),this.settings.mouseDrag&&(this.$element.addClass(this.options.dragClass),this.$stage.on("mousedown.owl.core",a.proxy(this.onDragStart,this)),this.$stage.on("dragstart.owl.core selectstart.owl.core",function(){return!1})),this.settings.touchDrag&&(this.$stage.on("touchstart.owl.core",a.proxy(this.onDragStart,this)),this.$stage.on("touchcancel.owl.core",a.proxy(this.onDragEnd,this)))},e.prototype.onDragStart=function(b){var d=null;3!==b.which&&(a.support.transform?(d=this.$stage.css("transform").replace(/.*\(|\)| /g,"").split(","),d={x:d[16===d.length?12:4],y:d[16===d.length?13:5]}):(d=this.$stage.position(),d={x:this.settings.rtl?d.left+this.$stage.width()-this.width()+this.settings.margin:d.left,y:d.top}),this.is("animating")&&(a.support.transform?this.animate(d.x):this.$stage.stop(),this.invalidate("position")),this.$element.toggleClass(this.options.grabClass,"mousedown"===b.type),this.speed(0),this._drag.time=(new Date).getTime(),this._drag.target=a(b.target),this._drag.stage.start=d,this._drag.stage.current=d,this._drag.pointer=this.pointer(b),a(c).on("mouseup.owl.core touchend.owl.core",a.proxy(this.onDragEnd,this)),a(c).one("mousemove.owl.core touchmove.owl.core",a.proxy(function(b){var d=this.difference(this._drag.pointer,this.pointer(b));a(c).on("mousemove.owl.core touchmove.owl.core",a.proxy(this.onDragMove,this)),Math.abs(d.x)<Math.abs(d.y)&&this.is("valid")||(b.preventDefault(),this.enter("dragging"),this.trigger("drag"))},this)))},e.prototype.onDragMove=function(a){var b=null,c=null,d=null,e=this.difference(this._drag.pointer,this.pointer(a)),f=this.difference(this._drag.stage.start,e);this.is("dragging")&&(a.preventDefault(),this.settings.loop?(b=this.coordinates(this.minimum()),c=this.coordinates(this.maximum()+1)-b,f.x=((f.x-b)%c+c)%c+b):(b=this.settings.rtl?this.coordinates(this.maximum()):this.coordinates(this.minimum()),c=this.settings.rtl?this.coordinates(this.minimum()):this.coordinates(this.maximum()),d=this.settings.pullDrag?-1*e.x/5:0,f.x=Math.max(Math.min(f.x,b+d),c+d)),this._drag.stage.current=f,this.animate(f.x))},e.prototype.onDragEnd=function(b){var d=this.difference(this._drag.pointer,this.pointer(b)),e=this._drag.stage.current,f=d.x>0^this.settings.rtl?"left":"right";a(c).off(".owl.core"),this.$element.removeClass(this.options.grabClass),(0!==d.x&&this.is("dragging")||!this.is("valid"))&&(this.speed(this.settings.dragEndSpeed||this.settings.smartSpeed),this.current(this.closest(e.x,0!==d.x?f:this._drag.direction)),this.invalidate("position"),this.update(),this._drag.direction=f,(Math.abs(d.x)>3||(new Date).getTime()-this._drag.time>300)&&this._drag.target.one("click.owl.core",function(){return!1})),this.is("dragging")&&(this.leave("dragging"),this.trigger("dragged"))},e.prototype.closest=function(b,c){var e=-1,f=30,g=this.width(),h=this.coordinates();return this.settings.freeDrag||a.each(h,a.proxy(function(a,i){return"left"===c&&b>i-f&&b<i+f?e=a:"right"===c&&b>i-g-f&&b<i-g+f?e=a+1:this.op(b,"<",i)&&this.op(b,">",h[a+1]!==d?h[a+1]:i-g)&&(e="left"===c?a+1:a),-1===e},this)),this.settings.loop||(this.op(b,">",h[this.minimum()])?e=b=this.minimum():this.op(b,"<",h[this.maximum()])&&(e=b=this.maximum())),e},e.prototype.animate=function(b){var c=this.speed()>0;this.is("animating")&&this.onTransitionEnd(),c&&(this.enter("animating"),this.trigger("translate")),a.support.transform3d&&a.support.transition?this.$stage.css({transform:"translate3d("+b+"px,0px,0px)",transition:this.speed()/1e3+"s"+(this.settings.slideTransition?" "+this.settings.slideTransition:"")}):c?this.$stage.animate({left:b+"px"},this.speed(),this.settings.fallbackEasing,a.proxy(this.onTransitionEnd,this)):this.$stage.css({left:b+"px"})},e.prototype.is=function(a){return this._states.current[a]&&this._states.current[a]>0},e.prototype.current=function(a){if(a===d)return this._current;if(0===this._items.length)return d;if(a=this.normalize(a),this._current!==a){var b=this.trigger("change",{property:{name:"position",value:a}});b.data!==d&&(a=this.normalize(b.data)),this._current=a,this.invalidate("position"),this.trigger("changed",{property:{name:"position",value:this._current}})}return this._current},e.prototype.invalidate=function(b){return"string"===a.type(b)&&(this._invalidated[b]=!0,this.is("valid")&&this.leave("valid")),a.map(this._invalidated,function(a,b){return b})},e.prototype.reset=function(a){(a=this.normalize(a))!==d&&(this._speed=0,this._current=a,this.suppress(["translate","translated"]),this.animate(this.coordinates(a)),this.release(["translate","translated"]))},e.prototype.normalize=function(a,b){var c=this._items.length,e=b?0:this._clones.length;return!this.isNumeric(a)||c<1?a=d:(a<0||a>=c+e)&&(a=((a-e/2)%c+c)%c+e/2),a},e.prototype.relative=function(a){return a-=this._clones.length/2,this.normalize(a,!0)},e.prototype.maximum=function(a){var b,c,d,e=this.settings,f=this._coordinates.length;if(e.loop)f=this._clones.length/2+this._items.length-1;else if(e.autoWidth||e.merge){if(b=this._items.length)for(c=this._items[--b].width(),d=this.$element.width();b--&&!((c+=this._items[b].width()+this.settings.margin)>d););f=b+1}else f=e.center?this._items.length-1:this._items.length-e.items;return a&&(f-=this._clones.length/2),Math.max(f,0)},e.prototype.minimum=function(a){return a?0:this._clones.length/2},e.prototype.items=function(a){return a===d?this._items.slice():(a=this.normalize(a,!0),this._items[a])},e.prototype.mergers=function(a){return a===d?this._mergers.slice():(a=this.normalize(a,!0),this._mergers[a])},e.prototype.clones=function(b){var c=this._clones.length/2,e=c+this._items.length,f=function(a){return a%2==0?e+a/2:c-(a+1)/2};return b===d?a.map(this._clones,function(a,b){return f(b)}):a.map(this._clones,function(a,c){return a===b?f(c):null})},e.prototype.speed=function(a){return a!==d&&(this._speed=a),this._speed},e.prototype.coordinates=function(b){var c,e=1,f=b-1;return b===d?a.map(this._coordinates,a.proxy(function(a,b){return this.coordinates(b)},this)):(this.settings.center?(this.settings.rtl&&(e=-1,f=b+1),c=this._coordinates[b],c+=(this.width()-c+(this._coordinates[f]||0))/2*e):c=this._coordinates[f]||0,c=Math.ceil(c))},e.prototype.duration=function(a,b,c){return 0===c?0:Math.min(Math.max(Math.abs(b-a),1),6)*Math.abs(c||this.settings.smartSpeed)},e.prototype.to=function(a,b){var c=this.current(),d=null,e=a-this.relative(c),f=(e>0)-(e<0),g=this._items.length,h=this.minimum(),i=this.maximum();this.settings.loop?(!this.settings.rewind&&Math.abs(e)>g/2&&(e+=-1*f*g),a=c+e,(d=((a-h)%g+g)%g+h)!==a&&d-e<=i&&d-e>0&&(c=d-e,a=d,this.reset(c))):this.settings.rewind?(i+=1,a=(a%i+i)%i):a=Math.max(h,Math.min(i,a)),this.speed(this.duration(c,a,b)),this.current(a),this.isVisible()&&this.update()},e.prototype.next=function(a){a=a||!1,this.to(this.relative(this.current())+1,a)},e.prototype.prev=function(a){a=a||!1,this.to(this.relative(this.current())-1,a)},e.prototype.onTransitionEnd=function(a){if(a!==d&&(a.stopPropagation(),(a.target||a.srcElement||a.originalTarget)!==this.$stage.get(0)))return!1;this.leave("animating"),this.trigger("translated")},e.prototype.viewport=function(){var d;return this.options.responsiveBaseElement!==b?d=a(this.options.responsiveBaseElement).width():b.innerWidth?d=b.innerWidth:c.documentElement&&c.documentElement.clientWidth?d=c.documentElement.clientWidth:console.warn("Can not detect viewport width."),d},e.prototype.replace=function(b){this.$stage.empty(),this._items=[],b&&(b=b instanceof jQuery?b:a(b)),this.settings.nestedItemSelector&&(b=b.find("."+this.settings.nestedItemSelector)),b.filter(function(){return 1===this.nodeType}).each(a.proxy(function(a,b){b=this.prepare(b),this.$stage.append(b),this._items.push(b),this._mergers.push(1*b.find("[data-merge]").addBack("[data-merge]").attr("data-merge")||1)},this)),this.reset(this.isNumeric(this.settings.startPosition)?this.settings.startPosition:0),this.invalidate("items")},e.prototype.add=function(b,c){var e=this.relative(this._current);c=c===d?this._items.length:this.normalize(c,!0),b=b instanceof jQuery?b:a(b),this.trigger("add",{content:b,position:c}),b=this.prepare(b),0===this._items.length||c===this._items.length?(0===this._items.length&&this.$stage.append(b),0!==this._items.length&&this._items[c-1].after(b),this._items.push(b),this._mergers.push(1*b.find("[data-merge]").addBack("[data-merge]").attr("data-merge")||1)):(this._items[c].before(b),this._items.splice(c,0,b),this._mergers.splice(c,0,1*b.find("[data-merge]").addBack("[data-merge]").attr("data-merge")||1)),this._items[e]&&this.reset(this._items[e].index()),this.invalidate("items"),this.trigger("added",{content:b,position:c})},e.prototype.remove=function(a){(a=this.normalize(a,!0))!==d&&(this.trigger("remove",{content:this._items[a],position:a}),this._items[a].remove(),this._items.splice(a,1),this._mergers.splice(a,1),this.invalidate("items"),this.trigger("removed",{content:null,position:a}))},e.prototype.preloadAutoWidthImages=function(b){b.each(a.proxy(function(b,c){this.enter("pre-loading"),c=a(c),a(new Image).one("load",a.proxy(function(a){c.attr("src",a.target.src),c.css("opacity",1),this.leave("pre-loading"),!this.is("pre-loading")&&!this.is("initializing")&&this.refresh()},this)).attr("src",c.attr("src")||c.attr("data-src")||c.attr("data-src-retina"))},this))},e.prototype.destroy=function(){this.$element.off(".owl.core"),this.$stage.off(".owl.core"),a(c).off(".owl.core"),!1!==this.settings.responsive&&(b.clearTimeout(this.resizeTimer),this.off(b,"resize",this._handlers.onThrottledResize));for(var d in this._plugins)this._plugins[d].destroy();this.$stage.children(".cloned").remove(),this.$stage.unwrap(),this.$stage.children().contents().unwrap(),this.$stage.children().unwrap(),this.$stage.remove(),this.$element.removeClass(this.options.refreshClass).removeClass(this.options.loadingClass).removeClass(this.options.loadedClass).removeClass(this.options.rtlClass).removeClass(this.options.dragClass).removeClass(this.options.grabClass).attr("class",this.$element.attr("class").replace(new RegExp(this.options.responsiveClass+"-\\S+\\s","g"),"")).removeData("owl.carousel")},e.prototype.op=function(a,b,c){var d=this.settings.rtl;switch(b){case"<":return d?a>c:a<c;case">":return d?a<c:a>c;case">=":return d?a<=c:a>=c;case"<=":return d?a>=c:a<=c}},e.prototype.on=function(a,b,c,d){a.addEventListener?a.addEventListener(b,c,d):a.attachEvent&&a.attachEvent("on"+b,c)},e.prototype.off=function(a,b,c,d){a.removeEventListener?a.removeEventListener(b,c,d):a.detachEvent&&a.detachEvent("on"+b,c)},e.prototype.trigger=function(b,c,d,f,g){var h={item:{count:this._items.length,index:this.current()}},i=a.camelCase(a.grep(["on",b,d],function(a){return a}).join("-").toLowerCase()),j=a.Event([b,"owl",d||"carousel"].join(".").toLowerCase(),a.extend({relatedTarget:this},h,c));return this._supress[b]||(a.each(this._plugins,function(a,b){b.onTrigger&&b.onTrigger(j)}),this.register({type:e.Type.Event,name:b}),this.$element.trigger(j),this.settings&&"function"==typeof this.settings[i]&&this.settings[i].call(this,j)),j},e.prototype.enter=function(b){a.each([b].concat(this._states.tags[b]||[]),a.proxy(function(a,b){this._states.current[b]===d&&(this._states.current[b]=0),this._states.current[b]++},this))},e.prototype.leave=function(b){a.each([b].concat(this._states.tags[b]||[]),a.proxy(function(a,b){this._states.current[b]--},this))},e.prototype.register=function(b){if(b.type===e.Type.Event){if(a.event.special[b.name]||(a.event.special[b.name]={}),!a.event.special[b.name].owl){var c=a.event.special[b.name]._default;a.event.special[b.name]._default=function(a){return!c||!c.apply||a.namespace&&-1!==a.namespace.indexOf("owl")?a.namespace&&a.namespace.indexOf("owl")>-1:c.apply(this,arguments)},a.event.special[b.name].owl=!0}}else b.type===e.Type.State&&(this._states.tags[b.name]?this._states.tags[b.name]=this._states.tags[b.name].concat(b.tags):this._states.tags[b.name]=b.tags,this._states.tags[b.name]=a.grep(this._states.tags[b.name],a.proxy(function(c,d){return a.inArray(c,this._states.tags[b.name])===d},this)))},e.prototype.suppress=function(b){a.each(b,a.proxy(function(a,b){this._supress[b]=!0},this))},e.prototype.release=function(b){a.each(b,a.proxy(function(a,b){delete this._supress[b]},this))},e.prototype.pointer=function(a){var c={x:null,y:null};return a=a.originalEvent||a||b.event,a=a.touches&&a.touches.length?a.touches[0]:a.changedTouches&&a.changedTouches.length?a.changedTouches[0]:a,a.pageX?(c.x=a.pageX,c.y=a.pageY):(c.x=a.clientX,c.y=a.clientY),c},e.prototype.isNumeric=function(a){return!isNaN(parseFloat(a))},e.prototype.difference=function(a,b){return{x:a.x-b.x,y:a.y-b.y}},a.fn.owlCarousel=function(b){var c=Array.prototype.slice.call(arguments,1);return this.each(function(){var d=a(this),f=d.data("owl.carousel");f||(f=new e(this,"object"==typeof b&&b),d.data("owl.carousel",f),a.each(["next","prev","to","destroy","refresh","replace","add","remove"],function(b,c){f.register({type:e.Type.Event,name:c}),f.$element.on(c+".owl.carousel.core",a.proxy(function(a){a.namespace&&a.relatedTarget!==this&&(this.suppress([c]),f[c].apply(this,[].slice.call(arguments,1)),this.release([c]))},f))})),"string"==typeof b&&"_"!==b.charAt(0)&&f[b].apply(f,c)})},a.fn.owlCarousel.Constructor=e}(window.Zepto||window.jQuery,window,document),function(a,b,c,d){var e=function(b){this._core=b,this._interval=null,this._visible=null,this._handlers={"initialized.owl.carousel":a.proxy(function(a){a.namespace&&this._core.settings.autoRefresh&&this.watch()},this)},this._core.options=a.extend({},e.Defaults,this._core.options),this._core.$element.on(this._handlers)};e.Defaults={autoRefresh:!0,autoRefreshInterval:500},e.prototype.watch=function(){this._interval||(this._visible=this._core.isVisible(),this._interval=b.setInterval(a.proxy(this.refresh,this),this._core.settings.autoRefreshInterval))},e.prototype.refresh=function(){this._core.isVisible()!==this._visible&&(this._visible=!this._visible,this._core.$element.toggleClass("owl-hidden",!this._visible),this._visible&&this._core.invalidate("width")&&this._core.refresh())},e.prototype.destroy=function(){var a,c;b.clearInterval(this._interval);for(a in this._handlers)this._core.$element.off(a,this._handlers[a]);for(c in Object.getOwnPropertyNames(this))"function"!=typeof this[c]&&(this[c]=null)},a.fn.owlCarousel.Constructor.Plugins.AutoRefresh=e}(window.Zepto||window.jQuery,window,document),function(a,b,c,d){var e=function(b){this._core=b,this._loaded=[],this._handlers={"initialized.owl.carousel change.owl.carousel resized.owl.carousel":a.proxy(function(b){if(b.namespace&&this._core.settings&&this._core.settings.lazyLoad&&(b.property&&"position"==b.property.name||"initialized"==b.type)){var c=this._core.settings,e=c.center&&Math.ceil(c.items/2)||c.items,f=c.center&&-1*e||0,g=(b.property&&b.property.value!==d?b.property.value:this._core.current())+f,h=this._core.clones().length,i=a.proxy(function(a,b){this.load(b)},this);for(c.lazyLoadEager>0&&(e+=c.lazyLoadEager,c.loop&&(g-=c.lazyLoadEager,e++));f++<e;)this.load(h/2+this._core.relative(g)),h&&a.each(this._core.clones(this._core.relative(g)),i),g++}},this)},this._core.options=a.extend({},e.Defaults,this._core.options),this._core.$element.on(this._handlers)};e.Defaults={lazyLoad:!1,lazyLoadEager:0},e.prototype.load=function(c){var d=this._core.$stage.children().eq(c),e=d&&d.find(".owl-lazy");!e||a.inArray(d.get(0),this._loaded)>-1||(e.each(a.proxy(function(c,d){var e,f=a(d),g=b.devicePixelRatio>1&&f.attr("data-src-retina")||f.attr("data-src")||f.attr("data-srcset");this._core.trigger("load",{element:f,url:g},"lazy"),f.is("img")?f.one("load.owl.lazy",a.proxy(function(){f.css("opacity",1),this._core.trigger("loaded",{element:f,url:g},"lazy")},this)).attr("src",g):f.is("source")?f.one("load.owl.lazy",a.proxy(function(){this._core.trigger("loaded",{element:f,url:g},"lazy")},this)).attr("srcset",g):(e=new Image,e.onload=a.proxy(function(){f.css({"background-image":'url("'+g+'")',opacity:"1"}),this._core.trigger("loaded",{element:f,url:g},"lazy")},this),e.src=g)},this)),this._loaded.push(d.get(0)))},e.prototype.destroy=function(){var a,b;for(a in this.handlers)this._core.$element.off(a,this.handlers[a]);for(b in Object.getOwnPropertyNames(this))"function"!=typeof this[b]&&(this[b]=null)},a.fn.owlCarousel.Constructor.Plugins.Lazy=e}(window.Zepto||window.jQuery,window,document),function(a,b,c,d){var e=function(c){this._core=c,this._previousHeight=null,this._handlers={"initialized.owl.carousel refreshed.owl.carousel":a.proxy(function(a){a.namespace&&this._core.settings.autoHeight&&this.update()},this),"changed.owl.carousel":a.proxy(function(a){a.namespace&&this._core.settings.autoHeight&&"position"===a.property.name&&this.update()},this),"loaded.owl.lazy":a.proxy(function(a){a.namespace&&this._core.settings.autoHeight&&a.element.closest("."+this._core.settings.itemClass).index()===this._core.current()&&this.update()},this)},this._core.options=a.extend({},e.Defaults,this._core.options),this._core.$element.on(this._handlers),this._intervalId=null;var d=this;a(b).on("load",function(){d._core.settings.autoHeight&&d.update()}),a(b).resize(function(){d._core.settings.autoHeight&&(null!=d._intervalId&&clearTimeout(d._intervalId),d._intervalId=setTimeout(function(){d.update()},250))})};e.Defaults={autoHeight:!1,autoHeightClass:"owl-height"},e.prototype.update=function(){var b=this._core._current,c=b+this._core.settings.items,d=this._core.settings.lazyLoad,e=this._core.$stage.children().toArray().slice(b,c),f=[],g=0;a.each(e,function(b,c){f.push(a(c).height())}),g=Math.max.apply(null,f),g<=1&&d&&this._previousHeight&&(g=this._previousHeight),this._previousHeight=g,this._core.$stage.parent().height(g).addClass(this._core.settings.autoHeightClass)},e.prototype.destroy=function(){var a,b;for(a in this._handlers)this._core.$element.off(a,this._handlers[a]);for(b in Object.getOwnPropertyNames(this))"function"!=typeof this[b]&&(this[b]=null)},a.fn.owlCarousel.Constructor.Plugins.AutoHeight=e}(window.Zepto||window.jQuery,window,document),function(a,b,c,d){var e=function(b){this._core=b,this._videos={},this._playing=null,this._handlers={"initialized.owl.carousel":a.proxy(function(a){a.namespace&&this._core.register({type:"state",name:"playing",tags:["interacting"]})},this),"resize.owl.carousel":a.proxy(function(a){a.namespace&&this._core.settings.video&&this.isInFullScreen()&&a.preventDefault()},this),"refreshed.owl.carousel":a.proxy(function(a){a.namespace&&this._core.is("resizing")&&this._core.$stage.find(".cloned .owl-video-frame").remove()},this),"changed.owl.carousel":a.proxy(function(a){a.namespace&&"position"===a.property.name&&this._playing&&this.stop()},this),"prepared.owl.carousel":a.proxy(function(b){if(b.namespace){var c=a(b.content).find(".owl-video");c.length&&(c.css("display","none"),this.fetch(c,a(b.content)))}},this)},this._core.options=a.extend({},e.Defaults,this._core.options),this._core.$element.on(this._handlers),this._core.$element.on("click.owl.video",".owl-video-play-icon",a.proxy(function(a){this.play(a)},this))};e.Defaults={video:!1,videoHeight:!1,videoWidth:!1},e.prototype.fetch=function(a,b){var c=function(){return a.attr("data-vimeo-id")?"vimeo":a.attr("data-vzaar-id")?"vzaar":"youtube"}(),d=a.attr("data-vimeo-id")||a.attr("data-youtube-id")||a.attr("data-vzaar-id"),e=a.attr("data-width")||this._core.settings.videoWidth,f=a.attr("data-height")||this._core.settings.videoHeight,g=a.attr("href");if(!g)throw new Error("Missing video URL.");if(d=g.match(/(http:|https:|)\/\/(player.|www.|app.)?(vimeo\.com|youtu(be\.com|\.be|be\.googleapis\.com|be\-nocookie\.com)|vzaar\.com)\/(video\/|videos\/|embed\/|channels\/.+\/|groups\/.+\/|watch\?v=|v\/)?([A-Za-z0-9._%-]*)(\&\S+)?/),d[3].indexOf("youtu")>-1)c="youtube";else if(d[3].indexOf("vimeo")>-1)c="vimeo";else{if(!(d[3].indexOf("vzaar")>-1))throw new Error("Video URL not supported.");c="vzaar"}d=d[6],this._videos[g]={type:c,id:d,width:e,height:f},b.attr("data-video",g),this.thumbnail(a,this._videos[g])},e.prototype.thumbnail=function(b,c){var d,e,f,g=c.width&&c.height?"width:"+c.width+"px;height:"+c.height+"px;":"",h=b.find("img"),i="src",j="",k=this._core.settings,l=function(c){e='<div class="owl-video-play-icon"></div>',d=k.lazyLoad?a("<div/>",{class:"owl-video-tn "+j,srcType:c}):a("<div/>",{class:"owl-video-tn",style:"opacity:1;background-image:url("+c+")"}),b.after(d),b.after(e)};if(b.wrap(a("<div/>",{class:"owl-video-wrapper",style:g})),this._core.settings.lazyLoad&&(i="data-src",j="owl-lazy"),h.length)return l(h.attr(i)),h.remove(),!1;"youtube"===c.type?(f="//img.youtube.com/vi/"+c.id+"/hqdefault.jpg",l(f)):"vimeo"===c.type?a.ajax({type:"GET",url:"//vimeo.com/api/v2/video/"+c.id+".json",jsonp:"callback",dataType:"jsonp",success:function(a){f=a[0].thumbnail_large,l(f)}}):"vzaar"===c.type&&a.ajax({type:"GET",url:"//vzaar.com/api/videos/"+c.id+".json",jsonp:"callback",dataType:"jsonp",success:function(a){f=a.framegrab_url,l(f)}})},e.prototype.stop=function(){this._core.trigger("stop",null,"video"),this._playing.find(".owl-video-frame").remove(),this._playing.removeClass("owl-video-playing"),this._playing=null,this._core.leave("playing"),this._core.trigger("stopped",null,"video")},e.prototype.play=function(b){var c,d=a(b.target),e=d.closest("."+this._core.settings.itemClass),f=this._videos[e.attr("data-video")],g=f.width||"100%",h=f.height||this._core.$stage.height();this._playing||(this._core.enter("playing"),this._core.trigger("play",null,"video"),e=this._core.items(this._core.relative(e.index())),this._core.reset(e.index()),c=a('<iframe frameborder="0" allowfullscreen mozallowfullscreen webkitAllowFullScreen ></iframe>'),c.attr("height",h),c.attr("width",g),"youtube"===f.type?c.attr("src","//www.youtube.com/embed/"+f.id+"?autoplay=1&rel=0&v="+f.id):"vimeo"===f.type?c.attr("src","//player.vimeo.com/video/"+f.id+"?autoplay=1"):"vzaar"===f.type&&c.attr("src","//view.vzaar.com/"+f.id+"/player?autoplay=true"),a(c).wrap('<div class="owl-video-frame" />').insertAfter(e.find(".owl-video")),this._playing=e.addClass("owl-video-playing"))},e.prototype.isInFullScreen=function(){var b=c.fullscreenElement||c.mozFullScreenElement||c.webkitFullscreenElement;return b&&a(b).parent().hasClass("owl-video-frame")},e.prototype.destroy=function(){var a,b;this._core.$element.off("click.owl.video");for(a in this._handlers)this._core.$element.off(a,this._handlers[a]);for(b in Object.getOwnPropertyNames(this))"function"!=typeof this[b]&&(this[b]=null)},a.fn.owlCarousel.Constructor.Plugins.Video=e}(window.Zepto||window.jQuery,window,document),function(a,b,c,d){var e=function(b){this.core=b,this.core.options=a.extend({},e.Defaults,this.core.options),this.swapping=!0,this.previous=d,this.next=d,this.handlers={"change.owl.carousel":a.proxy(function(a){a.namespace&&"position"==a.property.name&&(this.previous=this.core.current(),this.next=a.property.value)},this),"drag.owl.carousel dragged.owl.carousel translated.owl.carousel":a.proxy(function(a){a.namespace&&(this.swapping="translated"==a.type)},this),"translate.owl.carousel":a.proxy(function(a){a.namespace&&this.swapping&&(this.core.options.animateOut||this.core.options.animateIn)&&this.swap()},this)},this.core.$element.on(this.handlers)};e.Defaults={animateOut:!1,
animateIn:!1},e.prototype.swap=function(){if(1===this.core.settings.items&&a.support.animation&&a.support.transition){this.core.speed(0);var b,c=a.proxy(this.clear,this),d=this.core.$stage.children().eq(this.previous),e=this.core.$stage.children().eq(this.next),f=this.core.settings.animateIn,g=this.core.settings.animateOut;this.core.current()!==this.previous&&(g&&(b=this.core.coordinates(this.previous)-this.core.coordinates(this.next),d.one(a.support.animation.end,c).css({left:b+"px"}).addClass("animated owl-animated-out").addClass(g)),f&&e.one(a.support.animation.end,c).addClass("animated owl-animated-in").addClass(f))}},e.prototype.clear=function(b){a(b.target).css({left:""}).removeClass("animated owl-animated-out owl-animated-in").removeClass(this.core.settings.animateIn).removeClass(this.core.settings.animateOut),this.core.onTransitionEnd()},e.prototype.destroy=function(){var a,b;for(a in this.handlers)this.core.$element.off(a,this.handlers[a]);for(b in Object.getOwnPropertyNames(this))"function"!=typeof this[b]&&(this[b]=null)},a.fn.owlCarousel.Constructor.Plugins.Animate=e}(window.Zepto||window.jQuery,window,document),function(a,b,c,d){var e=function(b){this._core=b,this._call=null,this._time=0,this._timeout=0,this._paused=!0,this._handlers={"changed.owl.carousel":a.proxy(function(a){a.namespace&&"settings"===a.property.name?this._core.settings.autoplay?this.play():this.stop():a.namespace&&"position"===a.property.name&&this._paused&&(this._time=0)},this),"initialized.owl.carousel":a.proxy(function(a){a.namespace&&this._core.settings.autoplay&&this.play()},this),"play.owl.autoplay":a.proxy(function(a,b,c){a.namespace&&this.play(b,c)},this),"stop.owl.autoplay":a.proxy(function(a){a.namespace&&this.stop()},this),"mouseover.owl.autoplay":a.proxy(function(){this._core.settings.autoplayHoverPause&&this._core.is("rotating")&&this.pause()},this),"mouseleave.owl.autoplay":a.proxy(function(){this._core.settings.autoplayHoverPause&&this._core.is("rotating")&&this.play()},this),"touchstart.owl.core":a.proxy(function(){this._core.settings.autoplayHoverPause&&this._core.is("rotating")&&this.pause()},this),"touchend.owl.core":a.proxy(function(){this._core.settings.autoplayHoverPause&&this.play()},this)},this._core.$element.on(this._handlers),this._core.options=a.extend({},e.Defaults,this._core.options)};e.Defaults={autoplay:!1,autoplayTimeout:5e3,autoplayHoverPause:!1,autoplaySpeed:!1},e.prototype._next=function(d){this._call=b.setTimeout(a.proxy(this._next,this,d),this._timeout*(Math.round(this.read()/this._timeout)+1)-this.read()),this._core.is("interacting")||c.hidden||this._core.next(d||this._core.settings.autoplaySpeed)},e.prototype.read=function(){return(new Date).getTime()-this._time},e.prototype.play=function(c,d){var e;this._core.is("rotating")||this._core.enter("rotating"),c=c||this._core.settings.autoplayTimeout,e=Math.min(this._time%(this._timeout||c),c),this._paused?(this._time=this.read(),this._paused=!1):b.clearTimeout(this._call),this._time+=this.read()%c-e,this._timeout=c,this._call=b.setTimeout(a.proxy(this._next,this,d),c-e)},e.prototype.stop=function(){this._core.is("rotating")&&(this._time=0,this._paused=!0,b.clearTimeout(this._call),this._core.leave("rotating"))},e.prototype.pause=function(){this._core.is("rotating")&&!this._paused&&(this._time=this.read(),this._paused=!0,b.clearTimeout(this._call))},e.prototype.destroy=function(){var a,b;this.stop();for(a in this._handlers)this._core.$element.off(a,this._handlers[a]);for(b in Object.getOwnPropertyNames(this))"function"!=typeof this[b]&&(this[b]=null)},a.fn.owlCarousel.Constructor.Plugins.autoplay=e}(window.Zepto||window.jQuery,window,document),function(a,b,c,d){"use strict";var e=function(b){this._core=b,this._initialized=!1,this._pages=[],this._controls={},this._templates=[],this.$element=this._core.$element,this._overrides={next:this._core.next,prev:this._core.prev,to:this._core.to},this._handlers={"prepared.owl.carousel":a.proxy(function(b){b.namespace&&this._core.settings.dotsData&&this._templates.push('<div class="'+this._core.settings.dotClass+'">'+a(b.content).find("[data-dot]").addBack("[data-dot]").attr("data-dot")+"</div>")},this),"added.owl.carousel":a.proxy(function(a){a.namespace&&this._core.settings.dotsData&&this._templates.splice(a.position,0,this._templates.pop())},this),"remove.owl.carousel":a.proxy(function(a){a.namespace&&this._core.settings.dotsData&&this._templates.splice(a.position,1)},this),"changed.owl.carousel":a.proxy(function(a){a.namespace&&"position"==a.property.name&&this.draw()},this),"initialized.owl.carousel":a.proxy(function(a){a.namespace&&!this._initialized&&(this._core.trigger("initialize",null,"navigation"),this.initialize(),this.update(),this.draw(),this._initialized=!0,this._core.trigger("initialized",null,"navigation"))},this),"refreshed.owl.carousel":a.proxy(function(a){a.namespace&&this._initialized&&(this._core.trigger("refresh",null,"navigation"),this.update(),this.draw(),this._core.trigger("refreshed",null,"navigation"))},this)},this._core.options=a.extend({},e.Defaults,this._core.options),this.$element.on(this._handlers)};e.Defaults={nav:!1,navText:['<span aria-label="Previous">&#x2039;</span>','<span aria-label="Next">&#x203a;</span>'],navSpeed:!1,navElement:'button type="button" role="presentation"',navContainer:!1,navContainerClass:"owl-nav",navClass:["owl-prev","owl-next"],slideBy:1,dotClass:"owl-dot",dotsClass:"owl-dots",dots:!0,dotsEach:!1,dotsData:!1,dotsSpeed:!1,dotsContainer:!1},e.prototype.initialize=function(){var b,c=this._core.settings;this._controls.$relative=(c.navContainer?a(c.navContainer):a("<div>").addClass(c.navContainerClass).appendTo(this.$element)).addClass("disabled"),this._controls.$previous=a("<"+c.navElement+">").addClass(c.navClass[0]).html(c.navText[0]).prependTo(this._controls.$relative).on("click",a.proxy(function(a){this.prev(c.navSpeed)},this)),this._controls.$next=a("<"+c.navElement+">").addClass(c.navClass[1]).html(c.navText[1]).appendTo(this._controls.$relative).on("click",a.proxy(function(a){this.next(c.navSpeed)},this)),c.dotsData||(this._templates=[a('<button role="button">').addClass(c.dotClass).append(a("<span>")).prop("outerHTML")]),this._controls.$absolute=(c.dotsContainer?a(c.dotsContainer):a("<div>").addClass(c.dotsClass).appendTo(this.$element)).addClass("disabled"),this._controls.$absolute.on("click","button",a.proxy(function(b){var d=a(b.target).parent().is(this._controls.$absolute)?a(b.target).index():a(b.target).parent().index();b.preventDefault(),this.to(d,c.dotsSpeed)},this));for(b in this._overrides)this._core[b]=a.proxy(this[b],this)},e.prototype.destroy=function(){var a,b,c,d,e;e=this._core.settings;for(a in this._handlers)this.$element.off(a,this._handlers[a]);for(b in this._controls)"$relative"===b&&e.navContainer?this._controls[b].html(""):this._controls[b].remove();for(d in this.overides)this._core[d]=this._overrides[d];for(c in Object.getOwnPropertyNames(this))"function"!=typeof this[c]&&(this[c]=null)},e.prototype.update=function(){var a,b,c,d=this._core.clones().length/2,e=d+this._core.items().length,f=this._core.maximum(!0),g=this._core.settings,h=g.center||g.autoWidth||g.dotsData?1:g.dotsEach||g.items;if("page"!==g.slideBy&&(g.slideBy=Math.min(g.slideBy,g.items)),g.dots||"page"==g.slideBy)for(this._pages=[],a=d,b=0,c=0;a<e;a++){if(b>=h||0===b){if(this._pages.push({start:Math.min(f,a-d),end:a-d+h-1}),Math.min(f,a-d)===f)break;b=0,++c}b+=this._core.mergers(this._core.relative(a))}},e.prototype.draw=function(){var b,c=this._core.settings,d=this._core.items().length<=c.items,e=this._core.relative(this._core.current()),f=c.loop||c.rewind;this._controls.$relative.toggleClass("disabled",!c.nav||d),c.nav&&(this._controls.$previous.toggleClass("disabled",!f&&e<=this._core.minimum(!0)),this._controls.$next.toggleClass("disabled",!f&&e>=this._core.maximum(!0))),this._controls.$absolute.toggleClass("disabled",!c.dots||d),c.dots&&(b=this._pages.length-this._controls.$absolute.children().length,c.dotsData&&0!==b?this._controls.$absolute.html(this._templates.join("")):b>0?this._controls.$absolute.append(new Array(b+1).join(this._templates[0])):b<0&&this._controls.$absolute.children().slice(b).remove(),this._controls.$absolute.find(".active").removeClass("active"),this._controls.$absolute.children().eq(a.inArray(this.current(),this._pages)).addClass("active"))},e.prototype.onTrigger=function(b){var c=this._core.settings;b.page={index:a.inArray(this.current(),this._pages),count:this._pages.length,size:c&&(c.center||c.autoWidth||c.dotsData?1:c.dotsEach||c.items)}},e.prototype.current=function(){var b=this._core.relative(this._core.current());return a.grep(this._pages,a.proxy(function(a,c){return a.start<=b&&a.end>=b},this)).pop()},e.prototype.getPosition=function(b){var c,d,e=this._core.settings;return"page"==e.slideBy?(c=a.inArray(this.current(),this._pages),d=this._pages.length,b?++c:--c,c=this._pages[(c%d+d)%d].start):(c=this._core.relative(this._core.current()),d=this._core.items().length,b?c+=e.slideBy:c-=e.slideBy),c},e.prototype.next=function(b){a.proxy(this._overrides.to,this._core)(this.getPosition(!0),b)},e.prototype.prev=function(b){a.proxy(this._overrides.to,this._core)(this.getPosition(!1),b)},e.prototype.to=function(b,c,d){var e;!d&&this._pages.length?(e=this._pages.length,a.proxy(this._overrides.to,this._core)(this._pages[(b%e+e)%e].start,c)):a.proxy(this._overrides.to,this._core)(b,c)},a.fn.owlCarousel.Constructor.Plugins.Navigation=e}(window.Zepto||window.jQuery,window,document),function(a,b,c,d){"use strict";var e=function(c){this._core=c,this._hashes={},this.$element=this._core.$element,this._handlers={"initialized.owl.carousel":a.proxy(function(c){c.namespace&&"URLHash"===this._core.settings.startPosition&&a(b).trigger("hashchange.owl.navigation")},this),"prepared.owl.carousel":a.proxy(function(b){if(b.namespace){var c=a(b.content).find("[data-hash]").addBack("[data-hash]").attr("data-hash");if(!c)return;this._hashes[c]=b.content}},this),"changed.owl.carousel":a.proxy(function(c){if(c.namespace&&"position"===c.property.name){var d=this._core.items(this._core.relative(this._core.current())),e=a.map(this._hashes,function(a,b){return a===d?b:null}).join();if(!e||b.location.hash.slice(1)===e)return;b.location.hash=e}},this)},this._core.options=a.extend({},e.Defaults,this._core.options),this.$element.on(this._handlers),a(b).on("hashchange.owl.navigation",a.proxy(function(a){var c=b.location.hash.substring(1),e=this._core.$stage.children(),f=this._hashes[c]&&e.index(this._hashes[c]);f!==d&&f!==this._core.current()&&this._core.to(this._core.relative(f),!1,!0)},this))};e.Defaults={URLhashListener:!1},e.prototype.destroy=function(){var c,d;a(b).off("hashchange.owl.navigation");for(c in this._handlers)this._core.$element.off(c,this._handlers[c]);for(d in Object.getOwnPropertyNames(this))"function"!=typeof this[d]&&(this[d]=null)},a.fn.owlCarousel.Constructor.Plugins.Hash=e}(window.Zepto||window.jQuery,window,document),function(a,b,c,d){function e(b,c){var e=!1,f=b.charAt(0).toUpperCase()+b.slice(1);return a.each((b+" "+h.join(f+" ")+f).split(" "),function(a,b){if(g[b]!==d)return e=!c||b,!1}),e}function f(a){return e(a,!0)}var g=a("<support>").get(0).style,h="Webkit Moz O ms".split(" "),i={transition:{end:{WebkitTransition:"webkitTransitionEnd",MozTransition:"transitionend",OTransition:"oTransitionEnd",transition:"transitionend"}},animation:{end:{WebkitAnimation:"webkitAnimationEnd",MozAnimation:"animationend",OAnimation:"oAnimationEnd",animation:"animationend"}}},j={csstransforms:function(){return!!e("transform")},csstransforms3d:function(){return!!e("perspective")},csstransitions:function(){return!!e("transition")},cssanimations:function(){return!!e("animation")}};j.csstransitions()&&(a.support.transition=new String(f("transition")),a.support.transition.end=i.transition.end[a.support.transition]),j.cssanimations()&&(a.support.animation=new String(f("animation")),a.support.animation.end=i.animation.end[a.support.animation]),j.csstransforms()&&(a.support.transform=new String(f("transform")),a.support.transform3d=j.csstransforms3d())}(window.Zepto||window.jQuery,window,document);
// ==================================================
// fancyBox v3.5.7
//
// Licensed GPLv3 for open source use
// or fancyBox Commercial License for commercial use
//
// http://fancyapps.com/fancybox/
// Copyright 2019 fancyApps
//
// ==================================================
!function(t,e,n,o){"use strict";function i(t,e){var o,i,a,s=[],r=0;t&&t.isDefaultPrevented()||(t.preventDefault(),e=e||{},t&&t.data&&(e=h(t.data.options,e)),o=e.$target||n(t.currentTarget).trigger("blur"),(a=n.fancybox.getInstance())&&a.$trigger&&a.$trigger.is(o)||(e.selector?s=n(e.selector):(i=o.attr("data-fancybox")||"",i?(s=t.data?t.data.items:[],s=s.length?s.filter('[data-fancybox="'+i+'"]'):n('[data-fancybox="'+i+'"]')):s=[o]),r=n(s).index(o),r<0&&(r=0),a=n.fancybox.open(s,e,r),a.$trigger=o))}if(t.console=t.console||{info:function(t){}},n){if(n.fn.fancybox)return void console.info("fancyBox already initialized");var a={closeExisting:!1,loop:!1,gutter:50,keyboard:!0,preventCaptionOverlap:!0,arrows:!0,infobar:!0,smallBtn:"auto",toolbar:"auto",buttons:["zoom","slideShow","thumbs","close"],idleTime:3,protect:!1,modal:!1,image:{preload:!1},ajax:{settings:{data:{fancybox:!0}}},iframe:{tpl:'<iframe id="fancybox-frame{rnd}" name="fancybox-frame{rnd}" class="fancybox-iframe" allowfullscreen="allowfullscreen" allow="autoplay; fullscreen" src=""></iframe>',preload:!0,css:{},attr:{scrolling:"auto"}},video:{tpl:'<video class="fancybox-video" controls controlsList="nodownload" poster="{{poster}}"><source src="{{src}}" type="{{format}}" />Sorry, your browser doesn\'t support embedded videos, <a href="{{src}}">download</a> and watch with your favorite video player!</video>',format:"",autoStart:!0},defaultType:"image",animationEffect:"zoom",animationDuration:366,zoomOpacity:"auto",transitionEffect:"fade",transitionDuration:366,slideClass:"",baseClass:"",baseTpl:'<div class="fancybox-container" role="dialog" tabindex="-1"><div class="fancybox-bg"></div><div class="fancybox-inner"><div class="fancybox-infobar"><span data-fancybox-index></span>&nbsp;/&nbsp;<span data-fancybox-count></span></div><div class="fancybox-toolbar">{{buttons}}</div><div class="fancybox-navigation">{{arrows}}</div><div class="fancybox-stage"></div><div class="fancybox-caption"><div class="fancybox-caption__body"></div></div></div></div>',spinnerTpl:'<div class="fancybox-loading"></div>',errorTpl:'<div class="fancybox-error"><p>{{ERROR}}</p></div>',btnTpl:{download:'<a download data-fancybox-download class="fancybox-button fancybox-button--download" title="{{DOWNLOAD}}" href="javascript:;"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M18.62 17.09V19H5.38v-1.91zm-2.97-6.96L17 11.45l-5 4.87-5-4.87 1.36-1.32 2.68 2.64V5h1.92v7.77z"/></svg></a>',zoom:'<button data-fancybox-zoom class="fancybox-button fancybox-button--zoom" title="{{ZOOM}}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M18.7 17.3l-3-3a5.9 5.9 0 0 0-.6-7.6 5.9 5.9 0 0 0-8.4 0 5.9 5.9 0 0 0 0 8.4 5.9 5.9 0 0 0 7.7.7l3 3a1 1 0 0 0 1.3 0c.4-.5.4-1 0-1.5zM8.1 13.8a4 4 0 0 1 0-5.7 4 4 0 0 1 5.7 0 4 4 0 0 1 0 5.7 4 4 0 0 1-5.7 0z"/></svg></button>',close:'<button data-fancybox-close class="fancybox-button fancybox-button--close" title="{{CLOSE}}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 10.6L6.6 5.2 5.2 6.6l5.4 5.4-5.4 5.4 1.4 1.4 5.4-5.4 5.4 5.4 1.4-1.4-5.4-5.4 5.4-5.4-1.4-1.4-5.4 5.4z"/></svg></button>',arrowLeft:'<button data-fancybox-prev class="fancybox-button fancybox-button--arrow_left" title="{{PREV}}"><div><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M11.28 15.7l-1.34 1.37L5 12l4.94-5.07 1.34 1.38-2.68 2.72H19v1.94H8.6z"/></svg></div></button>',arrowRight:'<button data-fancybox-next class="fancybox-button fancybox-button--arrow_right" title="{{NEXT}}"><div><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M15.4 12.97l-2.68 2.72 1.34 1.38L19 12l-4.94-5.07-1.34 1.38 2.68 2.72H5v1.94z"/></svg></div></button>',smallBtn:'<button type="button" data-fancybox-close class="fancybox-button fancybox-close-small" title="{{CLOSE}}"><svg xmlns="http://www.w3.org/2000/svg" version="1" viewBox="0 0 24 24"><path d="M13 12l5-5-1-1-5 5-5-5-1 1 5 5-5 5 1 1 5-5 5 5 1-1z"/></svg></button>'},parentEl:"body",hideScrollbar:!0,autoFocus:!0,backFocus:!0,trapFocus:!0,fullScreen:{autoStart:!1},touch:{vertical:!0,momentum:!0},hash:null,media:{},slideShow:{autoStart:!1,speed:3e3},thumbs:{autoStart:!1,hideOnClose:!0,parentEl:".fancybox-container",axis:"y"},wheel:"auto",onInit:n.noop,beforeLoad:n.noop,afterLoad:n.noop,beforeShow:n.noop,afterShow:n.noop,beforeClose:n.noop,afterClose:n.noop,onActivate:n.noop,onDeactivate:n.noop,clickContent:function(t,e){return"image"===t.type&&"zoom"},clickSlide:"close",clickOutside:"close",dblclickContent:!1,dblclickSlide:!1,dblclickOutside:!1,mobile:{preventCaptionOverlap:!1,idleTime:!1,clickContent:function(t,e){return"image"===t.type&&"toggleControls"},clickSlide:function(t,e){return"image"===t.type?"toggleControls":"close"},dblclickContent:function(t,e){return"image"===t.type&&"zoom"},dblclickSlide:function(t,e){return"image"===t.type&&"zoom"}},lang:"en",i18n:{en:{CLOSE:"Close",NEXT:"Next",PREV:"Previous",ERROR:"The requested content cannot be loaded. <br/> Please try again later.",PLAY_START:"Start slideshow",PLAY_STOP:"Pause slideshow",FULL_SCREEN:"Full screen",THUMBS:"Thumbnails",DOWNLOAD:"Download",SHARE:"Share",ZOOM:"Zoom"},de:{CLOSE:"Schlie&szlig;en",NEXT:"Weiter",PREV:"Zur&uuml;ck",ERROR:"Die angeforderten Daten konnten nicht geladen werden. <br/> Bitte versuchen Sie es sp&auml;ter nochmal.",PLAY_START:"Diaschau starten",PLAY_STOP:"Diaschau beenden",FULL_SCREEN:"Vollbild",THUMBS:"Vorschaubilder",DOWNLOAD:"Herunterladen",SHARE:"Teilen",ZOOM:"Vergr&ouml;&szlig;ern"}}},s=n(t),r=n(e),c=0,l=function(t){return t&&t.hasOwnProperty&&t instanceof n},d=function(){return t.requestAnimationFrame||t.webkitRequestAnimationFrame||t.mozRequestAnimationFrame||t.oRequestAnimationFrame||function(e){return t.setTimeout(e,1e3/60)}}(),u=function(){return t.cancelAnimationFrame||t.webkitCancelAnimationFrame||t.mozCancelAnimationFrame||t.oCancelAnimationFrame||function(e){t.clearTimeout(e)}}(),f=function(){var t,n=e.createElement("fakeelement"),o={transition:"transitionend",OTransition:"oTransitionEnd",MozTransition:"transitionend",WebkitTransition:"webkitTransitionEnd"};for(t in o)if(void 0!==n.style[t])return o[t];return"transitionend"}(),p=function(t){return t&&t.length&&t[0].offsetHeight},h=function(t,e){var o=n.extend(!0,{},t,e);return n.each(e,function(t,e){n.isArray(e)&&(o[t]=e)}),o},g=function(t){var o,i;return!(!t||t.ownerDocument!==e)&&(n(".fancybox-container").css("pointer-events","none"),o={x:t.getBoundingClientRect().left+t.offsetWidth/2,y:t.getBoundingClientRect().top+t.offsetHeight/2},i=e.elementFromPoint(o.x,o.y)===t,n(".fancybox-container").css("pointer-events",""),i)},b=function(t,e,o){var i=this;i.opts=h({index:o},n.fancybox.defaults),n.isPlainObject(e)&&(i.opts=h(i.opts,e)),n.fancybox.isMobile&&(i.opts=h(i.opts,i.opts.mobile)),i.id=i.opts.id||++c,i.currIndex=parseInt(i.opts.index,10)||0,i.prevIndex=null,i.prevPos=null,i.currPos=0,i.firstRun=!0,i.group=[],i.slides={},i.addContent(t),i.group.length&&i.init()};n.extend(b.prototype,{init:function(){var o,i,a=this,s=a.group[a.currIndex],r=s.opts;r.closeExisting&&n.fancybox.close(!0),n("body").addClass("fancybox-active"),!n.fancybox.getInstance()&&!1!==r.hideScrollbar&&!n.fancybox.isMobile&&e.body.scrollHeight>t.innerHeight&&(n("head").append('<style id="fancybox-style-noscroll" type="text/css">.compensate-for-scrollbar{margin-right:'+(t.innerWidth-e.documentElement.clientWidth)+"px;}</style>"),n("body").addClass("compensate-for-scrollbar")),i="",n.each(r.buttons,function(t,e){i+=r.btnTpl[e]||""}),o=n(a.translate(a,r.baseTpl.replace("{{buttons}}",i).replace("{{arrows}}",r.btnTpl.arrowLeft+r.btnTpl.arrowRight))).attr("id","fancybox-container-"+a.id).addClass(r.baseClass).data("FancyBox",a).appendTo(r.parentEl),a.$refs={container:o},["bg","inner","infobar","toolbar","stage","caption","navigation"].forEach(function(t){a.$refs[t]=o.find(".fancybox-"+t)}),a.trigger("onInit"),a.activate(),a.jumpTo(a.currIndex)},translate:function(t,e){var n=t.opts.i18n[t.opts.lang]||t.opts.i18n.en;return e.replace(/\{\{(\w+)\}\}/g,function(t,e){return void 0===n[e]?t:n[e]})},addContent:function(t){var e,o=this,i=n.makeArray(t);n.each(i,function(t,e){var i,a,s,r,c,l={},d={};n.isPlainObject(e)?(l=e,d=e.opts||e):"object"===n.type(e)&&n(e).length?(i=n(e),d=i.data()||{},d=n.extend(!0,{},d,d.options),d.$orig=i,l.src=o.opts.src||d.src||i.attr("href"),l.type||l.src||(l.type="inline",l.src=e)):l={type:"html",src:e+""},l.opts=n.extend(!0,{},o.opts,d),n.isArray(d.buttons)&&(l.opts.buttons=d.buttons),n.fancybox.isMobile&&l.opts.mobile&&(l.opts=h(l.opts,l.opts.mobile)),a=l.type||l.opts.type,r=l.src||"",!a&&r&&((s=r.match(/\.(mp4|mov|ogv|webm)((\?|#).*)?$/i))?(a="video",l.opts.video.format||(l.opts.video.format="video/"+("ogv"===s[1]?"ogg":s[1]))):r.match(/(^data:image\/[a-z0-9+\/=]*,)|(\.(jp(e|g|eg)|gif|png|bmp|webp|svg|ico)((\?|#).*)?$)/i)?a="image":r.match(/\.(pdf)((\?|#).*)?$/i)?(a="iframe",l=n.extend(!0,l,{contentType:"pdf",opts:{iframe:{preload:!1}}})):"#"===r.charAt(0)&&(a="inline")),a?l.type=a:o.trigger("objectNeedsType",l),l.contentType||(l.contentType=n.inArray(l.type,["html","inline","ajax"])>-1?"html":l.type),l.index=o.group.length,"auto"==l.opts.smallBtn&&(l.opts.smallBtn=n.inArray(l.type,["html","inline","ajax"])>-1),"auto"===l.opts.toolbar&&(l.opts.toolbar=!l.opts.smallBtn),l.$thumb=l.opts.$thumb||null,l.opts.$trigger&&l.index===o.opts.index&&(l.$thumb=l.opts.$trigger.find("img:first"),l.$thumb.length&&(l.opts.$orig=l.opts.$trigger)),l.$thumb&&l.$thumb.length||!l.opts.$orig||(l.$thumb=l.opts.$orig.find("img:first")),l.$thumb&&!l.$thumb.length&&(l.$thumb=null),l.thumb=l.opts.thumb||(l.$thumb?l.$thumb[0].src:null),"function"===n.type(l.opts.caption)&&(l.opts.caption=l.opts.caption.apply(e,[o,l])),"function"===n.type(o.opts.caption)&&(l.opts.caption=o.opts.caption.apply(e,[o,l])),l.opts.caption instanceof n||(l.opts.caption=void 0===l.opts.caption?"":l.opts.caption+""),"ajax"===l.type&&(c=r.split(/\s+/,2),c.length>1&&(l.src=c.shift(),l.opts.filter=c.shift())),l.opts.modal&&(l.opts=n.extend(!0,l.opts,{trapFocus:!0,infobar:0,toolbar:0,smallBtn:0,keyboard:0,slideShow:0,fullScreen:0,thumbs:0,touch:0,clickContent:!1,clickSlide:!1,clickOutside:!1,dblclickContent:!1,dblclickSlide:!1,dblclickOutside:!1})),o.group.push(l)}),Object.keys(o.slides).length&&(o.updateControls(),(e=o.Thumbs)&&e.isActive&&(e.create(),e.focus()))},addEvents:function(){var e=this;e.removeEvents(),e.$refs.container.on("click.fb-close","[data-fancybox-close]",function(t){t.stopPropagation(),t.preventDefault(),e.close(t)}).on("touchstart.fb-prev click.fb-prev","[data-fancybox-prev]",function(t){t.stopPropagation(),t.preventDefault(),e.previous()}).on("touchstart.fb-next click.fb-next","[data-fancybox-next]",function(t){t.stopPropagation(),t.preventDefault(),e.next()}).on("click.fb","[data-fancybox-zoom]",function(t){e[e.isScaledDown()?"scaleToActual":"scaleToFit"]()}),s.on("orientationchange.fb resize.fb",function(t){t&&t.originalEvent&&"resize"===t.originalEvent.type?(e.requestId&&u(e.requestId),e.requestId=d(function(){e.update(t)})):(e.current&&"iframe"===e.current.type&&e.$refs.stage.hide(),setTimeout(function(){e.$refs.stage.show(),e.update(t)},n.fancybox.isMobile?600:250))}),r.on("keydown.fb",function(t){var o=n.fancybox?n.fancybox.getInstance():null,i=o.current,a=t.keyCode||t.which;if(9==a)return void(i.opts.trapFocus&&e.focus(t));if(!(!i.opts.keyboard||t.ctrlKey||t.altKey||t.shiftKey||n(t.target).is("input,textarea,video,audio,select")))return 8===a||27===a?(t.preventDefault(),void e.close(t)):37===a||38===a?(t.preventDefault(),void e.previous()):39===a||40===a?(t.preventDefault(),void e.next()):void e.trigger("afterKeydown",t,a)}),e.group[e.currIndex].opts.idleTime&&(e.idleSecondsCounter=0,r.on("mousemove.fb-idle mouseleave.fb-idle mousedown.fb-idle touchstart.fb-idle touchmove.fb-idle scroll.fb-idle keydown.fb-idle",function(t){e.idleSecondsCounter=0,e.isIdle&&e.showControls(),e.isIdle=!1}),e.idleInterval=t.setInterval(function(){++e.idleSecondsCounter>=e.group[e.currIndex].opts.idleTime&&!e.isDragging&&(e.isIdle=!0,e.idleSecondsCounter=0,e.hideControls())},1e3))},removeEvents:function(){var e=this;s.off("orientationchange.fb resize.fb"),r.off("keydown.fb .fb-idle"),this.$refs.container.off(".fb-close .fb-prev .fb-next"),e.idleInterval&&(t.clearInterval(e.idleInterval),e.idleInterval=null)},previous:function(t){return this.jumpTo(this.currPos-1,t)},next:function(t){return this.jumpTo(this.currPos+1,t)},jumpTo:function(t,e){var o,i,a,s,r,c,l,d,u,f=this,h=f.group.length;if(!(f.isDragging||f.isClosing||f.isAnimating&&f.firstRun)){if(t=parseInt(t,10),!(a=f.current?f.current.opts.loop:f.opts.loop)&&(t<0||t>=h))return!1;if(o=f.firstRun=!Object.keys(f.slides).length,r=f.current,f.prevIndex=f.currIndex,f.prevPos=f.currPos,s=f.createSlide(t),h>1&&((a||s.index<h-1)&&f.createSlide(t+1),(a||s.index>0)&&f.createSlide(t-1)),f.current=s,f.currIndex=s.index,f.currPos=s.pos,f.trigger("beforeShow",o),f.updateControls(),s.forcedDuration=void 0,n.isNumeric(e)?s.forcedDuration=e:e=s.opts[o?"animationDuration":"transitionDuration"],e=parseInt(e,10),i=f.isMoved(s),s.$slide.addClass("fancybox-slide--current"),o)return s.opts.animationEffect&&e&&f.$refs.container.css("transition-duration",e+"ms"),f.$refs.container.addClass("fancybox-is-open").trigger("focus"),f.loadSlide(s),void f.preload("image");c=n.fancybox.getTranslate(r.$slide),l=n.fancybox.getTranslate(f.$refs.stage),n.each(f.slides,function(t,e){n.fancybox.stop(e.$slide,!0)}),r.pos!==s.pos&&(r.isComplete=!1),r.$slide.removeClass("fancybox-slide--complete fancybox-slide--current"),i?(u=c.left-(r.pos*c.width+r.pos*r.opts.gutter),n.each(f.slides,function(t,o){o.$slide.removeClass("fancybox-animated").removeClass(function(t,e){return(e.match(/(^|\s)fancybox-fx-\S+/g)||[]).join(" ")});var i=o.pos*c.width+o.pos*o.opts.gutter;n.fancybox.setTranslate(o.$slide,{top:0,left:i-l.left+u}),o.pos!==s.pos&&o.$slide.addClass("fancybox-slide--"+(o.pos>s.pos?"next":"previous")),p(o.$slide),n.fancybox.animate(o.$slide,{top:0,left:(o.pos-s.pos)*c.width+(o.pos-s.pos)*o.opts.gutter},e,function(){o.$slide.css({transform:"",opacity:""}).removeClass("fancybox-slide--next fancybox-slide--previous"),o.pos===f.currPos&&f.complete()})})):e&&s.opts.transitionEffect&&(d="fancybox-animated fancybox-fx-"+s.opts.transitionEffect,r.$slide.addClass("fancybox-slide--"+(r.pos>s.pos?"next":"previous")),n.fancybox.animate(r.$slide,d,e,function(){r.$slide.removeClass(d).removeClass("fancybox-slide--next fancybox-slide--previous")},!1)),s.isLoaded?f.revealContent(s):f.loadSlide(s),f.preload("image")}},createSlide:function(t){var e,o,i=this;return o=t%i.group.length,o=o<0?i.group.length+o:o,!i.slides[t]&&i.group[o]&&(e=n('<div class="fancybox-slide"></div>').appendTo(i.$refs.stage),i.slides[t]=n.extend(!0,{},i.group[o],{pos:t,$slide:e,isLoaded:!1}),i.updateSlide(i.slides[t])),i.slides[t]},scaleToActual:function(t,e,o){var i,a,s,r,c,l=this,d=l.current,u=d.$content,f=n.fancybox.getTranslate(d.$slide).width,p=n.fancybox.getTranslate(d.$slide).height,h=d.width,g=d.height;l.isAnimating||l.isMoved()||!u||"image"!=d.type||!d.isLoaded||d.hasError||(l.isAnimating=!0,n.fancybox.stop(u),t=void 0===t?.5*f:t,e=void 0===e?.5*p:e,i=n.fancybox.getTranslate(u),i.top-=n.fancybox.getTranslate(d.$slide).top,i.left-=n.fancybox.getTranslate(d.$slide).left,r=h/i.width,c=g/i.height,a=.5*f-.5*h,s=.5*p-.5*g,h>f&&(a=i.left*r-(t*r-t),a>0&&(a=0),a<f-h&&(a=f-h)),g>p&&(s=i.top*c-(e*c-e),s>0&&(s=0),s<p-g&&(s=p-g)),l.updateCursor(h,g),n.fancybox.animate(u,{top:s,left:a,scaleX:r,scaleY:c},o||366,function(){l.isAnimating=!1}),l.SlideShow&&l.SlideShow.isActive&&l.SlideShow.stop())},scaleToFit:function(t){var e,o=this,i=o.current,a=i.$content;o.isAnimating||o.isMoved()||!a||"image"!=i.type||!i.isLoaded||i.hasError||(o.isAnimating=!0,n.fancybox.stop(a),e=o.getFitPos(i),o.updateCursor(e.width,e.height),n.fancybox.animate(a,{top:e.top,left:e.left,scaleX:e.width/a.width(),scaleY:e.height/a.height()},t||366,function(){o.isAnimating=!1}))},getFitPos:function(t){var e,o,i,a,s=this,r=t.$content,c=t.$slide,l=t.width||t.opts.width,d=t.height||t.opts.height,u={};return!!(t.isLoaded&&r&&r.length)&&(e=n.fancybox.getTranslate(s.$refs.stage).width,o=n.fancybox.getTranslate(s.$refs.stage).height,e-=parseFloat(c.css("paddingLeft"))+parseFloat(c.css("paddingRight"))+parseFloat(r.css("marginLeft"))+parseFloat(r.css("marginRight")),o-=parseFloat(c.css("paddingTop"))+parseFloat(c.css("paddingBottom"))+parseFloat(r.css("marginTop"))+parseFloat(r.css("marginBottom")),l&&d||(l=e,d=o),i=Math.min(1,e/l,o/d),l*=i,d*=i,l>e-.5&&(l=e),d>o-.5&&(d=o),"image"===t.type?(u.top=Math.floor(.5*(o-d))+parseFloat(c.css("paddingTop")),u.left=Math.floor(.5*(e-l))+parseFloat(c.css("paddingLeft"))):"video"===t.contentType&&(a=t.opts.width&&t.opts.height?l/d:t.opts.ratio||16/9,d>l/a?d=l/a:l>d*a&&(l=d*a)),u.width=l,u.height=d,u)},update:function(t){var e=this;n.each(e.slides,function(n,o){e.updateSlide(o,t)})},updateSlide:function(t,e){var o=this,i=t&&t.$content,a=t.width||t.opts.width,s=t.height||t.opts.height,r=t.$slide;o.adjustCaption(t),i&&(a||s||"video"===t.contentType)&&!t.hasError&&(n.fancybox.stop(i),n.fancybox.setTranslate(i,o.getFitPos(t)),t.pos===o.currPos&&(o.isAnimating=!1,o.updateCursor())),o.adjustLayout(t),r.length&&(r.trigger("refresh"),t.pos===o.currPos&&o.$refs.toolbar.add(o.$refs.navigation.find(".fancybox-button--arrow_right")).toggleClass("compensate-for-scrollbar",r.get(0).scrollHeight>r.get(0).clientHeight)),o.trigger("onUpdate",t,e)},centerSlide:function(t){var e=this,o=e.current,i=o.$slide;!e.isClosing&&o&&(i.siblings().css({transform:"",opacity:""}),i.parent().children().removeClass("fancybox-slide--previous fancybox-slide--next"),n.fancybox.animate(i,{top:0,left:0,opacity:1},void 0===t?0:t,function(){i.css({transform:"",opacity:""}),o.isComplete||e.complete()},!1))},isMoved:function(t){var e,o,i=t||this.current;return!!i&&(o=n.fancybox.getTranslate(this.$refs.stage),e=n.fancybox.getTranslate(i.$slide),!i.$slide.hasClass("fancybox-animated")&&(Math.abs(e.top-o.top)>.5||Math.abs(e.left-o.left)>.5))},updateCursor:function(t,e){var o,i,a=this,s=a.current,r=a.$refs.container;s&&!a.isClosing&&a.Guestures&&(r.removeClass("fancybox-is-zoomable fancybox-can-zoomIn fancybox-can-zoomOut fancybox-can-swipe fancybox-can-pan"),o=a.canPan(t,e),i=!!o||a.isZoomable(),r.toggleClass("fancybox-is-zoomable",i),n("[data-fancybox-zoom]").prop("disabled",!i),o?r.addClass("fancybox-can-pan"):i&&("zoom"===s.opts.clickContent||n.isFunction(s.opts.clickContent)&&"zoom"==s.opts.clickContent(s))?r.addClass("fancybox-can-zoomIn"):s.opts.touch&&(s.opts.touch.vertical||a.group.length>1)&&"video"!==s.contentType&&r.addClass("fancybox-can-swipe"))},isZoomable:function(){var t,e=this,n=e.current;if(n&&!e.isClosing&&"image"===n.type&&!n.hasError){if(!n.isLoaded)return!0;if((t=e.getFitPos(n))&&(n.width>t.width||n.height>t.height))return!0}return!1},isScaledDown:function(t,e){var o=this,i=!1,a=o.current,s=a.$content;return void 0!==t&&void 0!==e?i=t<a.width&&e<a.height:s&&(i=n.fancybox.getTranslate(s),i=i.width<a.width&&i.height<a.height),i},canPan:function(t,e){var o=this,i=o.current,a=null,s=!1;return"image"===i.type&&(i.isComplete||t&&e)&&!i.hasError&&(s=o.getFitPos(i),void 0!==t&&void 0!==e?a={width:t,height:e}:i.isComplete&&(a=n.fancybox.getTranslate(i.$content)),a&&s&&(s=Math.abs(a.width-s.width)>1.5||Math.abs(a.height-s.height)>1.5)),s},loadSlide:function(t){var e,o,i,a=this;if(!t.isLoading&&!t.isLoaded){if(t.isLoading=!0,!1===a.trigger("beforeLoad",t))return t.isLoading=!1,!1;switch(e=t.type,o=t.$slide,o.off("refresh").trigger("onReset").addClass(t.opts.slideClass),e){case"image":a.setImage(t);break;case"iframe":a.setIframe(t);break;case"html":a.setContent(t,t.src||t.content);break;case"video":a.setContent(t,t.opts.video.tpl.replace(/\{\{src\}\}/gi,t.src).replace("{{format}}",t.opts.videoFormat||t.opts.video.format||"").replace("{{poster}}",t.thumb||""));break;case"inline":n(t.src).length?a.setContent(t,n(t.src)):a.setError(t);break;case"ajax":a.showLoading(t),i=n.ajax(n.extend({},t.opts.ajax.settings,{url:t.src,success:function(e,n){"success"===n&&a.setContent(t,e)},error:function(e,n){e&&"abort"!==n&&a.setError(t)}})),o.one("onReset",function(){i.abort()});break;default:a.setError(t)}return!0}},setImage:function(t){var o,i=this;setTimeout(function(){var e=t.$image;i.isClosing||!t.isLoading||e&&e.length&&e[0].complete||t.hasError||i.showLoading(t)},50),i.checkSrcset(t),t.$content=n('<div class="fancybox-content"></div>').addClass("fancybox-is-hidden").appendTo(t.$slide.addClass("fancybox-slide--image")),!1!==t.opts.preload&&t.opts.width&&t.opts.height&&t.thumb&&(t.width=t.opts.width,t.height=t.opts.height,o=e.createElement("img"),o.onerror=function(){n(this).remove(),t.$ghost=null},o.onload=function(){i.afterLoad(t)},t.$ghost=n(o).addClass("fancybox-image").appendTo(t.$content).attr("src",t.thumb)),i.setBigImage(t)},checkSrcset:function(e){var n,o,i,a,s=e.opts.srcset||e.opts.image.srcset;if(s){i=t.devicePixelRatio||1,a=t.innerWidth*i,o=s.split(",").map(function(t){var e={};return t.trim().split(/\s+/).forEach(function(t,n){var o=parseInt(t.substring(0,t.length-1),10);if(0===n)return e.url=t;o&&(e.value=o,e.postfix=t[t.length-1])}),e}),o.sort(function(t,e){return t.value-e.value});for(var r=0;r<o.length;r++){var c=o[r];if("w"===c.postfix&&c.value>=a||"x"===c.postfix&&c.value>=i){n=c;break}}!n&&o.length&&(n=o[o.length-1]),n&&(e.src=n.url,e.width&&e.height&&"w"==n.postfix&&(e.height=e.width/e.height*n.value,e.width=n.value),e.opts.srcset=s)}},setBigImage:function(t){var o=this,i=e.createElement("img"),a=n(i);t.$image=a.one("error",function(){o.setError(t)}).one("load",function(){var e;t.$ghost||(o.resolveImageSlideSize(t,this.naturalWidth,this.naturalHeight),o.afterLoad(t)),o.isClosing||(t.opts.srcset&&(e=t.opts.sizes,e&&"auto"!==e||(e=(t.width/t.height>1&&s.width()/s.height()>1?"100":Math.round(t.width/t.height*100))+"vw"),a.attr("sizes",e).attr("srcset",t.opts.srcset)),t.$ghost&&setTimeout(function(){t.$ghost&&!o.isClosing&&t.$ghost.hide()},Math.min(300,Math.max(1e3,t.height/1600))),o.hideLoading(t))}).addClass("fancybox-image").attr("src",t.src).appendTo(t.$content),(i.complete||"complete"==i.readyState)&&a.naturalWidth&&a.naturalHeight?a.trigger("load"):i.error&&a.trigger("error")},resolveImageSlideSize:function(t,e,n){var o=parseInt(t.opts.width,10),i=parseInt(t.opts.height,10);t.width=e,t.height=n,o>0&&(t.width=o,t.height=Math.floor(o*n/e)),i>0&&(t.width=Math.floor(i*e/n),t.height=i)},setIframe:function(t){var e,o=this,i=t.opts.iframe,a=t.$slide;t.$content=n('<div class="fancybox-content'+(i.preload?" fancybox-is-hidden":"")+'"></div>').css(i.css).appendTo(a),a.addClass("fancybox-slide--"+t.contentType),t.$iframe=e=n(i.tpl.replace(/\{rnd\}/g,(new Date).getTime())).attr(i.attr).appendTo(t.$content),i.preload?(o.showLoading(t),e.on("load.fb error.fb",function(e){this.isReady=1,t.$slide.trigger("refresh"),o.afterLoad(t)}),a.on("refresh.fb",function(){var n,o,s=t.$content,r=i.css.width,c=i.css.height;if(1===e[0].isReady){try{n=e.contents(),o=n.find("body")}catch(t){}o&&o.length&&o.children().length&&(a.css("overflow","visible"),s.css({width:"100%","max-width":"100%",height:"9999px"}),void 0===r&&(r=Math.ceil(Math.max(o[0].clientWidth,o.outerWidth(!0)))),s.css("width",r||"").css("max-width",""),void 0===c&&(c=Math.ceil(Math.max(o[0].clientHeight,o.outerHeight(!0)))),s.css("height",c||""),a.css("overflow","auto")),s.removeClass("fancybox-is-hidden")}})):o.afterLoad(t),e.attr("src",t.src),a.one("onReset",function(){try{n(this).find("iframe").hide().unbind().attr("src","//about:blank")}catch(t){}n(this).off("refresh.fb").empty(),t.isLoaded=!1,t.isRevealed=!1})},setContent:function(t,e){var o=this;o.isClosing||(o.hideLoading(t),t.$content&&n.fancybox.stop(t.$content),t.$slide.empty(),l(e)&&e.parent().length?((e.hasClass("fancybox-content")||e.parent().hasClass("fancybox-content"))&&e.parents(".fancybox-slide").trigger("onReset"),t.$placeholder=n("<div>").hide().insertAfter(e),e.css("display","inline-block")):t.hasError||("string"===n.type(e)&&(e=n("<div>").append(n.trim(e)).contents()),t.opts.filter&&(e=n("<div>").html(e).find(t.opts.filter))),t.$slide.one("onReset",function(){n(this).find("video,audio").trigger("pause"),t.$placeholder&&(t.$placeholder.after(e.removeClass("fancybox-content").hide()).remove(),t.$placeholder=null),t.$smallBtn&&(t.$smallBtn.remove(),t.$smallBtn=null),t.hasError||(n(this).empty(),t.isLoaded=!1,t.isRevealed=!1)}),n(e).appendTo(t.$slide),n(e).is("video,audio")&&(n(e).addClass("fancybox-video"),n(e).wrap("<div></div>"),t.contentType="video",t.opts.width=t.opts.width||n(e).attr("width"),t.opts.height=t.opts.height||n(e).attr("height")),t.$content=t.$slide.children().filter("div,form,main,video,audio,article,.fancybox-content").first(),t.$content.siblings().hide(),t.$content.length||(t.$content=t.$slide.wrapInner("<div></div>").children().first()),t.$content.addClass("fancybox-content"),t.$slide.addClass("fancybox-slide--"+t.contentType),o.afterLoad(t))},setError:function(t){t.hasError=!0,t.$slide.trigger("onReset").removeClass("fancybox-slide--"+t.contentType).addClass("fancybox-slide--error"),t.contentType="html",this.setContent(t,this.translate(t,t.opts.errorTpl)),t.pos===this.currPos&&(this.isAnimating=!1)},showLoading:function(t){var e=this;(t=t||e.current)&&!t.$spinner&&(t.$spinner=n(e.translate(e,e.opts.spinnerTpl)).appendTo(t.$slide).hide().fadeIn("fast"))},hideLoading:function(t){var e=this;(t=t||e.current)&&t.$spinner&&(t.$spinner.stop().remove(),delete t.$spinner)},afterLoad:function(t){var e=this;e.isClosing||(t.isLoading=!1,t.isLoaded=!0,e.trigger("afterLoad",t),e.hideLoading(t),!t.opts.smallBtn||t.$smallBtn&&t.$smallBtn.length||(t.$smallBtn=n(e.translate(t,t.opts.btnTpl.smallBtn)).appendTo(t.$content)),t.opts.protect&&t.$content&&!t.hasError&&(t.$content.on("contextmenu.fb",function(t){return 2==t.button&&t.preventDefault(),!0}),"image"===t.type&&n('<div class="fancybox-spaceball"></div>').appendTo(t.$content)),e.adjustCaption(t),e.adjustLayout(t),t.pos===e.currPos&&e.updateCursor(),e.revealContent(t))},adjustCaption:function(t){var e,n=this,o=t||n.current,i=o.opts.caption,a=o.opts.preventCaptionOverlap,s=n.$refs.caption,r=!1;s.toggleClass("fancybox-caption--separate",a),a&&i&&i.length&&(o.pos!==n.currPos?(e=s.clone().appendTo(s.parent()),e.children().eq(0).empty().html(i),r=e.outerHeight(!0),e.empty().remove()):n.$caption&&(r=n.$caption.outerHeight(!0)),o.$slide.css("padding-bottom",r||""))},adjustLayout:function(t){var e,n,o,i,a=this,s=t||a.current;s.isLoaded&&!0!==s.opts.disableLayoutFix&&(s.$content.css("margin-bottom",""),s.$content.outerHeight()>s.$slide.height()+.5&&(o=s.$slide[0].style["padding-bottom"],i=s.$slide.css("padding-bottom"),parseFloat(i)>0&&(e=s.$slide[0].scrollHeight,s.$slide.css("padding-bottom",0),Math.abs(e-s.$slide[0].scrollHeight)<1&&(n=i),s.$slide.css("padding-bottom",o))),s.$content.css("margin-bottom",n))},revealContent:function(t){var e,o,i,a,s=this,r=t.$slide,c=!1,l=!1,d=s.isMoved(t),u=t.isRevealed;return t.isRevealed=!0,e=t.opts[s.firstRun?"animationEffect":"transitionEffect"],i=t.opts[s.firstRun?"animationDuration":"transitionDuration"],i=parseInt(void 0===t.forcedDuration?i:t.forcedDuration,10),!d&&t.pos===s.currPos&&i||(e=!1),"zoom"===e&&(t.pos===s.currPos&&i&&"image"===t.type&&!t.hasError&&(l=s.getThumbPos(t))?c=s.getFitPos(t):e="fade"),"zoom"===e?(s.isAnimating=!0,c.scaleX=c.width/l.width,c.scaleY=c.height/l.height,a=t.opts.zoomOpacity,"auto"==a&&(a=Math.abs(t.width/t.height-l.width/l.height)>.1),a&&(l.opacity=.1,c.opacity=1),n.fancybox.setTranslate(t.$content.removeClass("fancybox-is-hidden"),l),p(t.$content),void n.fancybox.animate(t.$content,c,i,function(){s.isAnimating=!1,s.complete()})):(s.updateSlide(t),e?(n.fancybox.stop(r),o="fancybox-slide--"+(t.pos>=s.prevPos?"next":"previous")+" fancybox-animated fancybox-fx-"+e,r.addClass(o).removeClass("fancybox-slide--current"),t.$content.removeClass("fancybox-is-hidden"),p(r),"image"!==t.type&&t.$content.hide().show(0),void n.fancybox.animate(r,"fancybox-slide--current",i,function(){r.removeClass(o).css({transform:"",opacity:""}),t.pos===s.currPos&&s.complete()},!0)):(t.$content.removeClass("fancybox-is-hidden"),u||!d||"image"!==t.type||t.hasError||t.$content.hide().fadeIn("fast"),void(t.pos===s.currPos&&s.complete())))},getThumbPos:function(t){var e,o,i,a,s,r=!1,c=t.$thumb;return!(!c||!g(c[0]))&&(e=n.fancybox.getTranslate(c),o=parseFloat(c.css("border-top-width")||0),i=parseFloat(c.css("border-right-width")||0),a=parseFloat(c.css("border-bottom-width")||0),s=parseFloat(c.css("border-left-width")||0),r={top:e.top+o,left:e.left+s,width:e.width-i-s,height:e.height-o-a,scaleX:1,scaleY:1},e.width>0&&e.height>0&&r)},complete:function(){var t,e=this,o=e.current,i={};!e.isMoved()&&o.isLoaded&&(o.isComplete||(o.isComplete=!0,o.$slide.siblings().trigger("onReset"),e.preload("inline"),p(o.$slide),o.$slide.addClass("fancybox-slide--complete"),n.each(e.slides,function(t,o){o.pos>=e.currPos-1&&o.pos<=e.currPos+1?i[o.pos]=o:o&&(n.fancybox.stop(o.$slide),o.$slide.off().remove())}),e.slides=i),e.isAnimating=!1,e.updateCursor(),e.trigger("afterShow"),o.opts.video.autoStart&&o.$slide.find("video,audio").filter(":visible:first").trigger("play").one("ended",function(){Document.exitFullscreen?Document.exitFullscreen():this.webkitExitFullscreen&&this.webkitExitFullscreen(),e.next()}),o.opts.autoFocus&&"html"===o.contentType&&(t=o.$content.find("input[autofocus]:enabled:visible:first"),t.length?t.trigger("focus"):e.focus(null,!0)),o.$slide.scrollTop(0).scrollLeft(0))},preload:function(t){var e,n,o=this;o.group.length<2||(n=o.slides[o.currPos+1],e=o.slides[o.currPos-1],e&&e.type===t&&o.loadSlide(e),n&&n.type===t&&o.loadSlide(n))},focus:function(t,o){var i,a,s=this,r=["a[href]","area[href]",'input:not([disabled]):not([type="hidden"]):not([aria-hidden])',"select:not([disabled]):not([aria-hidden])","textarea:not([disabled]):not([aria-hidden])","button:not([disabled]):not([aria-hidden])","iframe","object","embed","video","audio","[contenteditable]",'[tabindex]:not([tabindex^="-"])'].join(",");s.isClosing||(i=!t&&s.current&&s.current.isComplete?s.current.$slide.find("*:visible"+(o?":not(.fancybox-close-small)":"")):s.$refs.container.find("*:visible"),i=i.filter(r).filter(function(){return"hidden"!==n(this).css("visibility")&&!n(this).hasClass("disabled")}),i.length?(a=i.index(e.activeElement),t&&t.shiftKey?(a<0||0==a)&&(t.preventDefault(),i.eq(i.length-1).trigger("focus")):(a<0||a==i.length-1)&&(t&&t.preventDefault(),i.eq(0).trigger("focus"))):s.$refs.container.trigger("focus"))},activate:function(){var t=this;n(".fancybox-container").each(function(){var e=n(this).data("FancyBox");e&&e.id!==t.id&&!e.isClosing&&(e.trigger("onDeactivate"),e.removeEvents(),e.isVisible=!1)}),t.isVisible=!0,(t.current||t.isIdle)&&(t.update(),t.updateControls()),t.trigger("onActivate"),t.addEvents()},close:function(t,e){var o,i,a,s,r,c,l,u=this,f=u.current,h=function(){u.cleanUp(t)};return!u.isClosing&&(u.isClosing=!0,!1===u.trigger("beforeClose",t)?(u.isClosing=!1,d(function(){u.update()}),!1):(u.removeEvents(),a=f.$content,o=f.opts.animationEffect,i=n.isNumeric(e)?e:o?f.opts.animationDuration:0,f.$slide.removeClass("fancybox-slide--complete fancybox-slide--next fancybox-slide--previous fancybox-animated"),!0!==t?n.fancybox.stop(f.$slide):o=!1,f.$slide.siblings().trigger("onReset").remove(),i&&u.$refs.container.removeClass("fancybox-is-open").addClass("fancybox-is-closing").css("transition-duration",i+"ms"),u.hideLoading(f),u.hideControls(!0),u.updateCursor(),"zoom"!==o||a&&i&&"image"===f.type&&!u.isMoved()&&!f.hasError&&(l=u.getThumbPos(f))||(o="fade"),"zoom"===o?(n.fancybox.stop(a),s=n.fancybox.getTranslate(a),c={top:s.top,left:s.left,scaleX:s.width/l.width,scaleY:s.height/l.height,width:l.width,height:l.height},r=f.opts.zoomOpacity,
"auto"==r&&(r=Math.abs(f.width/f.height-l.width/l.height)>.1),r&&(l.opacity=0),n.fancybox.setTranslate(a,c),p(a),n.fancybox.animate(a,l,i,h),!0):(o&&i?n.fancybox.animate(f.$slide.addClass("fancybox-slide--previous").removeClass("fancybox-slide--current"),"fancybox-animated fancybox-fx-"+o,i,h):!0===t?setTimeout(h,i):h(),!0)))},cleanUp:function(e){var o,i,a,s=this,r=s.current.opts.$orig;s.current.$slide.trigger("onReset"),s.$refs.container.empty().remove(),s.trigger("afterClose",e),s.current.opts.backFocus&&(r&&r.length&&r.is(":visible")||(r=s.$trigger),r&&r.length&&(i=t.scrollX,a=t.scrollY,r.trigger("focus"),n("html, body").scrollTop(a).scrollLeft(i))),s.current=null,o=n.fancybox.getInstance(),o?o.activate():(n("body").removeClass("fancybox-active compensate-for-scrollbar"),n("#fancybox-style-noscroll").remove())},trigger:function(t,e){var o,i=Array.prototype.slice.call(arguments,1),a=this,s=e&&e.opts?e:a.current;if(s?i.unshift(s):s=a,i.unshift(a),n.isFunction(s.opts[t])&&(o=s.opts[t].apply(s,i)),!1===o)return o;"afterClose"!==t&&a.$refs?a.$refs.container.trigger(t+".fb",i):r.trigger(t+".fb",i)},updateControls:function(){var t=this,o=t.current,i=o.index,a=t.$refs.container,s=t.$refs.caption,r=o.opts.caption;o.$slide.trigger("refresh"),r&&r.length?(t.$caption=s,s.children().eq(0).html(r)):t.$caption=null,t.hasHiddenControls||t.isIdle||t.showControls(),a.find("[data-fancybox-count]").html(t.group.length),a.find("[data-fancybox-index]").html(i+1),a.find("[data-fancybox-prev]").prop("disabled",!o.opts.loop&&i<=0),a.find("[data-fancybox-next]").prop("disabled",!o.opts.loop&&i>=t.group.length-1),"image"===o.type?a.find("[data-fancybox-zoom]").show().end().find("[data-fancybox-download]").attr("href",o.opts.image.src||o.src).show():o.opts.toolbar&&a.find("[data-fancybox-download],[data-fancybox-zoom]").hide(),n(e.activeElement).is(":hidden,[disabled]")&&t.$refs.container.trigger("focus")},hideControls:function(t){var e=this,n=["infobar","toolbar","nav"];!t&&e.current.opts.preventCaptionOverlap||n.push("caption"),this.$refs.container.removeClass(n.map(function(t){return"fancybox-show-"+t}).join(" ")),this.hasHiddenControls=!0},showControls:function(){var t=this,e=t.current?t.current.opts:t.opts,n=t.$refs.container;t.hasHiddenControls=!1,t.idleSecondsCounter=0,n.toggleClass("fancybox-show-toolbar",!(!e.toolbar||!e.buttons)).toggleClass("fancybox-show-infobar",!!(e.infobar&&t.group.length>1)).toggleClass("fancybox-show-caption",!!t.$caption).toggleClass("fancybox-show-nav",!!(e.arrows&&t.group.length>1)).toggleClass("fancybox-is-modal",!!e.modal)},toggleControls:function(){this.hasHiddenControls?this.showControls():this.hideControls()}}),n.fancybox={version:"3.5.7",defaults:a,getInstance:function(t){var e=n('.fancybox-container:not(".fancybox-is-closing"):last').data("FancyBox"),o=Array.prototype.slice.call(arguments,1);return e instanceof b&&("string"===n.type(t)?e[t].apply(e,o):"function"===n.type(t)&&t.apply(e,o),e)},open:function(t,e,n){return new b(t,e,n)},close:function(t){var e=this.getInstance();e&&(e.close(),!0===t&&this.close(t))},destroy:function(){this.close(!0),r.add("body").off("click.fb-start","**")},isMobile:/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent),use3d:function(){var n=e.createElement("div");return t.getComputedStyle&&t.getComputedStyle(n)&&t.getComputedStyle(n).getPropertyValue("transform")&&!(e.documentMode&&e.documentMode<11)}(),getTranslate:function(t){var e;return!(!t||!t.length)&&(e=t[0].getBoundingClientRect(),{top:e.top||0,left:e.left||0,width:e.width,height:e.height,opacity:parseFloat(t.css("opacity"))})},setTranslate:function(t,e){var n="",o={};if(t&&e)return void 0===e.left&&void 0===e.top||(n=(void 0===e.left?t.position().left:e.left)+"px, "+(void 0===e.top?t.position().top:e.top)+"px",n=this.use3d?"translate3d("+n+", 0px)":"translate("+n+")"),void 0!==e.scaleX&&void 0!==e.scaleY?n+=" scale("+e.scaleX+", "+e.scaleY+")":void 0!==e.scaleX&&(n+=" scaleX("+e.scaleX+")"),n.length&&(o.transform=n),void 0!==e.opacity&&(o.opacity=e.opacity),void 0!==e.width&&(o.width=e.width),void 0!==e.height&&(o.height=e.height),t.css(o)},animate:function(t,e,o,i,a){var s,r=this;n.isFunction(o)&&(i=o,o=null),r.stop(t),s=r.getTranslate(t),t.on(f,function(c){(!c||!c.originalEvent||t.is(c.originalEvent.target)&&"z-index"!=c.originalEvent.propertyName)&&(r.stop(t),n.isNumeric(o)&&t.css("transition-duration",""),n.isPlainObject(e)?void 0!==e.scaleX&&void 0!==e.scaleY&&r.setTranslate(t,{top:e.top,left:e.left,width:s.width*e.scaleX,height:s.height*e.scaleY,scaleX:1,scaleY:1}):!0!==a&&t.removeClass(e),n.isFunction(i)&&i(c))}),n.isNumeric(o)&&t.css("transition-duration",o+"ms"),n.isPlainObject(e)?(void 0!==e.scaleX&&void 0!==e.scaleY&&(delete e.width,delete e.height,t.parent().hasClass("fancybox-slide--image")&&t.parent().addClass("fancybox-is-scaling")),n.fancybox.setTranslate(t,e)):t.addClass(e),t.data("timer",setTimeout(function(){t.trigger(f)},o+33))},stop:function(t,e){t&&t.length&&(clearTimeout(t.data("timer")),e&&t.trigger(f),t.off(f).css("transition-duration",""),t.parent().removeClass("fancybox-is-scaling"))}},n.fn.fancybox=function(t){var e;return t=t||{},e=t.selector||!1,e?n("body").off("click.fb-start",e).on("click.fb-start",e,{options:t},i):this.off("click.fb-start").on("click.fb-start",{items:this,options:t},i),this},r.on("click.fb-start","[data-fancybox]",i),r.on("click.fb-start","[data-fancybox-trigger]",function(t){n('[data-fancybox="'+n(this).attr("data-fancybox-trigger")+'"]').eq(n(this).attr("data-fancybox-index")||0).trigger("click.fb-start",{$trigger:n(this)})}),function(){var t=null;r.on("mousedown mouseup focus blur",".fancybox-button",function(e){switch(e.type){case"mousedown":t=n(this);break;case"mouseup":t=null;break;case"focusin":n(".fancybox-button").removeClass("fancybox-focus"),n(this).is(t)||n(this).is("[disabled]")||n(this).addClass("fancybox-focus");break;case"focusout":n(".fancybox-button").removeClass("fancybox-focus")}})}()}}(window,document,jQuery),function(t){"use strict";var e={youtube:{matcher:/(youtube\.com|youtu\.be|youtube\-nocookie\.com)\/(watch\?(.*&)?v=|v\/|u\/|embed\/?)?(videoseries\?list=(.*)|[\w-]{11}|\?listType=(.*)&list=(.*))(.*)/i,params:{autoplay:1,autohide:1,fs:1,rel:0,hd:1,wmode:"transparent",enablejsapi:1,html5:1},paramPlace:8,type:"iframe",url:"https://www.youtube-nocookie.com/embed/$4",thumb:"https://img.youtube.com/vi/$4/hqdefault.jpg"},vimeo:{matcher:/^.+vimeo.com\/(.*\/)?([\d]+)(.*)?/,params:{autoplay:1,hd:1,show_title:1,show_byline:1,show_portrait:0,fullscreen:1},paramPlace:3,type:"iframe",url:"//player.vimeo.com/video/$2"},instagram:{matcher:/(instagr\.am|instagram\.com)\/p\/([a-zA-Z0-9_\-]+)\/?/i,type:"image",url:"//$1/p/$2/media/?size=l"},gmap_place:{matcher:/(maps\.)?google\.([a-z]{2,3}(\.[a-z]{2})?)\/(((maps\/(place\/(.*)\/)?\@(.*),(\d+.?\d+?)z))|(\?ll=))(.*)?/i,type:"iframe",url:function(t){return"//maps.google."+t[2]+"/?ll="+(t[9]?t[9]+"&z="+Math.floor(t[10])+(t[12]?t[12].replace(/^\//,"&"):""):t[12]+"").replace(/\?/,"&")+"&output="+(t[12]&&t[12].indexOf("layer=c")>0?"svembed":"embed")}},gmap_search:{matcher:/(maps\.)?google\.([a-z]{2,3}(\.[a-z]{2})?)\/(maps\/search\/)(.*)/i,type:"iframe",url:function(t){return"//maps.google."+t[2]+"/maps?q="+t[5].replace("query=","q=").replace("api=1","")+"&output=embed"}}},n=function(e,n,o){if(e)return o=o||"","object"===t.type(o)&&(o=t.param(o,!0)),t.each(n,function(t,n){e=e.replace("$"+t,n||"")}),o.length&&(e+=(e.indexOf("?")>0?"&":"?")+o),e};t(document).on("objectNeedsType.fb",function(o,i,a){var s,r,c,l,d,u,f,p=a.src||"",h=!1;s=t.extend(!0,{},e,a.opts.media),t.each(s,function(e,o){if(c=p.match(o.matcher)){if(h=o.type,f=e,u={},o.paramPlace&&c[o.paramPlace]){d=c[o.paramPlace],"?"==d[0]&&(d=d.substring(1)),d=d.split("&");for(var i=0;i<d.length;++i){var s=d[i].split("=",2);2==s.length&&(u[s[0]]=decodeURIComponent(s[1].replace(/\+/g," ")))}}return l=t.extend(!0,{},o.params,a.opts[e],u),p="function"===t.type(o.url)?o.url.call(this,c,l,a):n(o.url,c,l),r="function"===t.type(o.thumb)?o.thumb.call(this,c,l,a):n(o.thumb,c),"youtube"===e?p=p.replace(/&t=((\d+)m)?(\d+)s/,function(t,e,n,o){return"&start="+((n?60*parseInt(n,10):0)+parseInt(o,10))}):"vimeo"===e&&(p=p.replace("&%23","#")),!1}}),h?(a.opts.thumb||a.opts.$thumb&&a.opts.$thumb.length||(a.opts.thumb=r),"iframe"===h&&(a.opts=t.extend(!0,a.opts,{iframe:{preload:!1,attr:{scrolling:"no"}}})),t.extend(a,{type:h,src:p,origSrc:a.src,contentSource:f,contentType:"image"===h?"image":"gmap_place"==f||"gmap_search"==f?"map":"video"})):p&&(a.type=a.opts.defaultType)});var o={youtube:{src:"https://www.youtube.com/iframe_api",class:"YT",loading:!1,loaded:!1},vimeo:{src:"https://player.vimeo.com/api/player.js",class:"Vimeo",loading:!1,loaded:!1},load:function(t){var e,n=this;if(this[t].loaded)return void setTimeout(function(){n.done(t)});this[t].loading||(this[t].loading=!0,e=document.createElement("script"),e.type="text/javascript",e.src=this[t].src,"youtube"===t?window.onYouTubeIframeAPIReady=function(){n[t].loaded=!0,n.done(t)}:e.onload=function(){n[t].loaded=!0,n.done(t)},document.body.appendChild(e))},done:function(e){var n,o,i;"youtube"===e&&delete window.onYouTubeIframeAPIReady,(n=t.fancybox.getInstance())&&(o=n.current.$content.find("iframe"),"youtube"===e&&void 0!==YT&&YT?i=new YT.Player(o.attr("id"),{events:{onStateChange:function(t){0==t.data&&n.next()}}}):"vimeo"===e&&void 0!==Vimeo&&Vimeo&&(i=new Vimeo.Player(o),i.on("ended",function(){n.next()})))}};t(document).on({"afterShow.fb":function(t,e,n){e.group.length>1&&("youtube"===n.contentSource||"vimeo"===n.contentSource)&&o.load(n.contentSource)}})}(jQuery),function(t,e,n){"use strict";var o=function(){return t.requestAnimationFrame||t.webkitRequestAnimationFrame||t.mozRequestAnimationFrame||t.oRequestAnimationFrame||function(e){return t.setTimeout(e,1e3/60)}}(),i=function(){return t.cancelAnimationFrame||t.webkitCancelAnimationFrame||t.mozCancelAnimationFrame||t.oCancelAnimationFrame||function(e){t.clearTimeout(e)}}(),a=function(e){var n=[];e=e.originalEvent||e||t.e,e=e.touches&&e.touches.length?e.touches:e.changedTouches&&e.changedTouches.length?e.changedTouches:[e];for(var o in e)e[o].pageX?n.push({x:e[o].pageX,y:e[o].pageY}):e[o].clientX&&n.push({x:e[o].clientX,y:e[o].clientY});return n},s=function(t,e,n){return e&&t?"x"===n?t.x-e.x:"y"===n?t.y-e.y:Math.sqrt(Math.pow(t.x-e.x,2)+Math.pow(t.y-e.y,2)):0},r=function(t){if(t.is('a,area,button,[role="button"],input,label,select,summary,textarea,video,audio,iframe')||n.isFunction(t.get(0).onclick)||t.data("selectable"))return!0;for(var e=0,o=t[0].attributes,i=o.length;e<i;e++)if("data-fancybox-"===o[e].nodeName.substr(0,14))return!0;return!1},c=function(e){var n=t.getComputedStyle(e)["overflow-y"],o=t.getComputedStyle(e)["overflow-x"],i=("scroll"===n||"auto"===n)&&e.scrollHeight>e.clientHeight,a=("scroll"===o||"auto"===o)&&e.scrollWidth>e.clientWidth;return i||a},l=function(t){for(var e=!1;;){if(e=c(t.get(0)))break;if(t=t.parent(),!t.length||t.hasClass("fancybox-stage")||t.is("body"))break}return e},d=function(t){var e=this;e.instance=t,e.$bg=t.$refs.bg,e.$stage=t.$refs.stage,e.$container=t.$refs.container,e.destroy(),e.$container.on("touchstart.fb.touch mousedown.fb.touch",n.proxy(e,"ontouchstart"))};d.prototype.destroy=function(){var t=this;t.$container.off(".fb.touch"),n(e).off(".fb.touch"),t.requestId&&(i(t.requestId),t.requestId=null),t.tapped&&(clearTimeout(t.tapped),t.tapped=null)},d.prototype.ontouchstart=function(o){var i=this,c=n(o.target),d=i.instance,u=d.current,f=u.$slide,p=u.$content,h="touchstart"==o.type;if(h&&i.$container.off("mousedown.fb.touch"),(!o.originalEvent||2!=o.originalEvent.button)&&f.length&&c.length&&!r(c)&&!r(c.parent())&&(c.is("img")||!(o.originalEvent.clientX>c[0].clientWidth+c.offset().left))){if(!u||d.isAnimating||u.$slide.hasClass("fancybox-animated"))return o.stopPropagation(),void o.preventDefault();i.realPoints=i.startPoints=a(o),i.startPoints.length&&(u.touch&&o.stopPropagation(),i.startEvent=o,i.canTap=!0,i.$target=c,i.$content=p,i.opts=u.opts.touch,i.isPanning=!1,i.isSwiping=!1,i.isZooming=!1,i.isScrolling=!1,i.canPan=d.canPan(),i.startTime=(new Date).getTime(),i.distanceX=i.distanceY=i.distance=0,i.canvasWidth=Math.round(f[0].clientWidth),i.canvasHeight=Math.round(f[0].clientHeight),i.contentLastPos=null,i.contentStartPos=n.fancybox.getTranslate(i.$content)||{top:0,left:0},i.sliderStartPos=n.fancybox.getTranslate(f),i.stagePos=n.fancybox.getTranslate(d.$refs.stage),i.sliderStartPos.top-=i.stagePos.top,i.sliderStartPos.left-=i.stagePos.left,i.contentStartPos.top-=i.stagePos.top,i.contentStartPos.left-=i.stagePos.left,n(e).off(".fb.touch").on(h?"touchend.fb.touch touchcancel.fb.touch":"mouseup.fb.touch mouseleave.fb.touch",n.proxy(i,"ontouchend")).on(h?"touchmove.fb.touch":"mousemove.fb.touch",n.proxy(i,"ontouchmove")),n.fancybox.isMobile&&e.addEventListener("scroll",i.onscroll,!0),((i.opts||i.canPan)&&(c.is(i.$stage)||i.$stage.find(c).length)||(c.is(".fancybox-image")&&o.preventDefault(),n.fancybox.isMobile&&c.parents(".fancybox-caption").length))&&(i.isScrollable=l(c)||l(c.parent()),n.fancybox.isMobile&&i.isScrollable||o.preventDefault(),(1===i.startPoints.length||u.hasError)&&(i.canPan?(n.fancybox.stop(i.$content),i.isPanning=!0):i.isSwiping=!0,i.$container.addClass("fancybox-is-grabbing")),2===i.startPoints.length&&"image"===u.type&&(u.isLoaded||u.$ghost)&&(i.canTap=!1,i.isSwiping=!1,i.isPanning=!1,i.isZooming=!0,n.fancybox.stop(i.$content),i.centerPointStartX=.5*(i.startPoints[0].x+i.startPoints[1].x)-n(t).scrollLeft(),i.centerPointStartY=.5*(i.startPoints[0].y+i.startPoints[1].y)-n(t).scrollTop(),i.percentageOfImageAtPinchPointX=(i.centerPointStartX-i.contentStartPos.left)/i.contentStartPos.width,i.percentageOfImageAtPinchPointY=(i.centerPointStartY-i.contentStartPos.top)/i.contentStartPos.height,i.startDistanceBetweenFingers=s(i.startPoints[0],i.startPoints[1]))))}},d.prototype.onscroll=function(t){var n=this;n.isScrolling=!0,e.removeEventListener("scroll",n.onscroll,!0)},d.prototype.ontouchmove=function(t){var e=this;return void 0!==t.originalEvent.buttons&&0===t.originalEvent.buttons?void e.ontouchend(t):e.isScrolling?void(e.canTap=!1):(e.newPoints=a(t),void((e.opts||e.canPan)&&e.newPoints.length&&e.newPoints.length&&(e.isSwiping&&!0===e.isSwiping||t.preventDefault(),e.distanceX=s(e.newPoints[0],e.startPoints[0],"x"),e.distanceY=s(e.newPoints[0],e.startPoints[0],"y"),e.distance=s(e.newPoints[0],e.startPoints[0]),e.distance>0&&(e.isSwiping?e.onSwipe(t):e.isPanning?e.onPan():e.isZooming&&e.onZoom()))))},d.prototype.onSwipe=function(e){var a,s=this,r=s.instance,c=s.isSwiping,l=s.sliderStartPos.left||0;if(!0!==c)"x"==c&&(s.distanceX>0&&(s.instance.group.length<2||0===s.instance.current.index&&!s.instance.current.opts.loop)?l+=Math.pow(s.distanceX,.8):s.distanceX<0&&(s.instance.group.length<2||s.instance.current.index===s.instance.group.length-1&&!s.instance.current.opts.loop)?l-=Math.pow(-s.distanceX,.8):l+=s.distanceX),s.sliderLastPos={top:"x"==c?0:s.sliderStartPos.top+s.distanceY,left:l},s.requestId&&(i(s.requestId),s.requestId=null),s.requestId=o(function(){s.sliderLastPos&&(n.each(s.instance.slides,function(t,e){var o=e.pos-s.instance.currPos;n.fancybox.setTranslate(e.$slide,{top:s.sliderLastPos.top,left:s.sliderLastPos.left+o*s.canvasWidth+o*e.opts.gutter})}),s.$container.addClass("fancybox-is-sliding"))});else if(Math.abs(s.distance)>10){if(s.canTap=!1,r.group.length<2&&s.opts.vertical?s.isSwiping="y":r.isDragging||!1===s.opts.vertical||"auto"===s.opts.vertical&&n(t).width()>800?s.isSwiping="x":(a=Math.abs(180*Math.atan2(s.distanceY,s.distanceX)/Math.PI),s.isSwiping=a>45&&a<135?"y":"x"),"y"===s.isSwiping&&n.fancybox.isMobile&&s.isScrollable)return void(s.isScrolling=!0);r.isDragging=s.isSwiping,s.startPoints=s.newPoints,n.each(r.slides,function(t,e){var o,i;n.fancybox.stop(e.$slide),o=n.fancybox.getTranslate(e.$slide),i=n.fancybox.getTranslate(r.$refs.stage),e.$slide.css({transform:"",opacity:"","transition-duration":""}).removeClass("fancybox-animated").removeClass(function(t,e){return(e.match(/(^|\s)fancybox-fx-\S+/g)||[]).join(" ")}),e.pos===r.current.pos&&(s.sliderStartPos.top=o.top-i.top,s.sliderStartPos.left=o.left-i.left),n.fancybox.setTranslate(e.$slide,{top:o.top-i.top,left:o.left-i.left})}),r.SlideShow&&r.SlideShow.isActive&&r.SlideShow.stop()}},d.prototype.onPan=function(){var t=this;if(s(t.newPoints[0],t.realPoints[0])<(n.fancybox.isMobile?10:5))return void(t.startPoints=t.newPoints);t.canTap=!1,t.contentLastPos=t.limitMovement(),t.requestId&&i(t.requestId),t.requestId=o(function(){n.fancybox.setTranslate(t.$content,t.contentLastPos)})},d.prototype.limitMovement=function(){var t,e,n,o,i,a,s=this,r=s.canvasWidth,c=s.canvasHeight,l=s.distanceX,d=s.distanceY,u=s.contentStartPos,f=u.left,p=u.top,h=u.width,g=u.height;return i=h>r?f+l:f,a=p+d,t=Math.max(0,.5*r-.5*h),e=Math.max(0,.5*c-.5*g),n=Math.min(r-h,.5*r-.5*h),o=Math.min(c-g,.5*c-.5*g),l>0&&i>t&&(i=t-1+Math.pow(-t+f+l,.8)||0),l<0&&i<n&&(i=n+1-Math.pow(n-f-l,.8)||0),d>0&&a>e&&(a=e-1+Math.pow(-e+p+d,.8)||0),d<0&&a<o&&(a=o+1-Math.pow(o-p-d,.8)||0),{top:a,left:i}},d.prototype.limitPosition=function(t,e,n,o){var i=this,a=i.canvasWidth,s=i.canvasHeight;return n>a?(t=t>0?0:t,t=t<a-n?a-n:t):t=Math.max(0,a/2-n/2),o>s?(e=e>0?0:e,e=e<s-o?s-o:e):e=Math.max(0,s/2-o/2),{top:e,left:t}},d.prototype.onZoom=function(){var e=this,a=e.contentStartPos,r=a.width,c=a.height,l=a.left,d=a.top,u=s(e.newPoints[0],e.newPoints[1]),f=u/e.startDistanceBetweenFingers,p=Math.floor(r*f),h=Math.floor(c*f),g=(r-p)*e.percentageOfImageAtPinchPointX,b=(c-h)*e.percentageOfImageAtPinchPointY,m=(e.newPoints[0].x+e.newPoints[1].x)/2-n(t).scrollLeft(),v=(e.newPoints[0].y+e.newPoints[1].y)/2-n(t).scrollTop(),y=m-e.centerPointStartX,x=v-e.centerPointStartY,w=l+(g+y),$=d+(b+x),S={top:$,left:w,scaleX:f,scaleY:f};e.canTap=!1,e.newWidth=p,e.newHeight=h,e.contentLastPos=S,e.requestId&&i(e.requestId),e.requestId=o(function(){n.fancybox.setTranslate(e.$content,e.contentLastPos)})},d.prototype.ontouchend=function(t){var o=this,s=o.isSwiping,r=o.isPanning,c=o.isZooming,l=o.isScrolling;if(o.endPoints=a(t),o.dMs=Math.max((new Date).getTime()-o.startTime,1),o.$container.removeClass("fancybox-is-grabbing"),n(e).off(".fb.touch"),e.removeEventListener("scroll",o.onscroll,!0),o.requestId&&(i(o.requestId),o.requestId=null),o.isSwiping=!1,o.isPanning=!1,o.isZooming=!1,o.isScrolling=!1,o.instance.isDragging=!1,o.canTap)return o.onTap(t);o.speed=100,o.velocityX=o.distanceX/o.dMs*.5,o.velocityY=o.distanceY/o.dMs*.5,r?o.endPanning():c?o.endZooming():o.endSwiping(s,l)},d.prototype.endSwiping=function(t,e){var o=this,i=!1,a=o.instance.group.length,s=Math.abs(o.distanceX),r="x"==t&&a>1&&(o.dMs>130&&s>10||s>50);o.sliderLastPos=null,"y"==t&&!e&&Math.abs(o.distanceY)>50?(n.fancybox.animate(o.instance.current.$slide,{top:o.sliderStartPos.top+o.distanceY+150*o.velocityY,opacity:0},200),i=o.instance.close(!0,250)):r&&o.distanceX>0?i=o.instance.previous(300):r&&o.distanceX<0&&(i=o.instance.next(300)),!1!==i||"x"!=t&&"y"!=t||o.instance.centerSlide(200),o.$container.removeClass("fancybox-is-sliding")},d.prototype.endPanning=function(){var t,e,o,i=this;i.contentLastPos&&(!1===i.opts.momentum||i.dMs>350?(t=i.contentLastPos.left,e=i.contentLastPos.top):(t=i.contentLastPos.left+500*i.velocityX,e=i.contentLastPos.top+500*i.velocityY),o=i.limitPosition(t,e,i.contentStartPos.width,i.contentStartPos.height),o.width=i.contentStartPos.width,o.height=i.contentStartPos.height,n.fancybox.animate(i.$content,o,366))},d.prototype.endZooming=function(){var t,e,o,i,a=this,s=a.instance.current,r=a.newWidth,c=a.newHeight;a.contentLastPos&&(t=a.contentLastPos.left,e=a.contentLastPos.top,i={top:e,left:t,width:r,height:c,scaleX:1,scaleY:1},n.fancybox.setTranslate(a.$content,i),r<a.canvasWidth&&c<a.canvasHeight?a.instance.scaleToFit(150):r>s.width||c>s.height?a.instance.scaleToActual(a.centerPointStartX,a.centerPointStartY,150):(o=a.limitPosition(t,e,r,c),n.fancybox.animate(a.$content,o,150)))},d.prototype.onTap=function(e){var o,i=this,s=n(e.target),r=i.instance,c=r.current,l=e&&a(e)||i.startPoints,d=l[0]?l[0].x-n(t).scrollLeft()-i.stagePos.left:0,u=l[0]?l[0].y-n(t).scrollTop()-i.stagePos.top:0,f=function(t){var o=c.opts[t];if(n.isFunction(o)&&(o=o.apply(r,[c,e])),o)switch(o){case"close":r.close(i.startEvent);break;case"toggleControls":r.toggleControls();break;case"next":r.next();break;case"nextOrClose":r.group.length>1?r.next():r.close(i.startEvent);break;case"zoom":"image"==c.type&&(c.isLoaded||c.$ghost)&&(r.canPan()?r.scaleToFit():r.isScaledDown()?r.scaleToActual(d,u):r.group.length<2&&r.close(i.startEvent))}};if((!e.originalEvent||2!=e.originalEvent.button)&&(s.is("img")||!(d>s[0].clientWidth+s.offset().left))){if(s.is(".fancybox-bg,.fancybox-inner,.fancybox-outer,.fancybox-container"))o="Outside";else if(s.is(".fancybox-slide"))o="Slide";else{if(!r.current.$content||!r.current.$content.find(s).addBack().filter(s).length)return;o="Content"}if(i.tapped){if(clearTimeout(i.tapped),i.tapped=null,Math.abs(d-i.tapX)>50||Math.abs(u-i.tapY)>50)return this;f("dblclick"+o)}else i.tapX=d,i.tapY=u,c.opts["dblclick"+o]&&c.opts["dblclick"+o]!==c.opts["click"+o]?i.tapped=setTimeout(function(){i.tapped=null,r.isAnimating||f("click"+o)},500):f("click"+o);return this}},n(e).on("onActivate.fb",function(t,e){e&&!e.Guestures&&(e.Guestures=new d(e))}).on("beforeClose.fb",function(t,e){e&&e.Guestures&&e.Guestures.destroy()})}(window,document,jQuery),function(t,e){"use strict";e.extend(!0,e.fancybox.defaults,{btnTpl:{slideShow:'<button data-fancybox-play class="fancybox-button fancybox-button--play" title="{{PLAY_START}}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M6.5 5.4v13.2l11-6.6z"/></svg><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M8.33 5.75h2.2v12.5h-2.2V5.75zm5.15 0h2.2v12.5h-2.2V5.75z"/></svg></button>'},slideShow:{autoStart:!1,speed:3e3,progress:!0}});var n=function(t){this.instance=t,this.init()};e.extend(n.prototype,{timer:null,isActive:!1,$button:null,init:function(){var t=this,n=t.instance,o=n.group[n.currIndex].opts.slideShow;t.$button=n.$refs.toolbar.find("[data-fancybox-play]").on("click",function(){t.toggle()}),n.group.length<2||!o?t.$button.hide():o.progress&&(t.$progress=e('<div class="fancybox-progress"></div>').appendTo(n.$refs.inner))},set:function(t){var n=this,o=n.instance,i=o.current;i&&(!0===t||i.opts.loop||o.currIndex<o.group.length-1)?n.isActive&&"video"!==i.contentType&&(n.$progress&&e.fancybox.animate(n.$progress.show(),{scaleX:1},i.opts.slideShow.speed),n.timer=setTimeout(function(){o.current.opts.loop||o.current.index!=o.group.length-1?o.next():o.jumpTo(0)},i.opts.slideShow.speed)):(n.stop(),o.idleSecondsCounter=0,o.showControls())},clear:function(){var t=this;clearTimeout(t.timer),t.timer=null,t.$progress&&t.$progress.removeAttr("style").hide()},start:function(){var t=this,e=t.instance.current;e&&(t.$button.attr("title",(e.opts.i18n[e.opts.lang]||e.opts.i18n.en).PLAY_STOP).removeClass("fancybox-button--play").addClass("fancybox-button--pause"),t.isActive=!0,e.isComplete&&t.set(!0),t.instance.trigger("onSlideShowChange",!0))},stop:function(){var t=this,e=t.instance.current;t.clear(),t.$button.attr("title",(e.opts.i18n[e.opts.lang]||e.opts.i18n.en).PLAY_START).removeClass("fancybox-button--pause").addClass("fancybox-button--play"),t.isActive=!1,t.instance.trigger("onSlideShowChange",!1),t.$progress&&t.$progress.removeAttr("style").hide()},toggle:function(){var t=this;t.isActive?t.stop():t.start()}}),e(t).on({"onInit.fb":function(t,e){e&&!e.SlideShow&&(e.SlideShow=new n(e))},"beforeShow.fb":function(t,e,n,o){var i=e&&e.SlideShow;o?i&&n.opts.slideShow.autoStart&&i.start():i&&i.isActive&&i.clear()},"afterShow.fb":function(t,e,n){var o=e&&e.SlideShow;o&&o.isActive&&o.set()},"afterKeydown.fb":function(n,o,i,a,s){var r=o&&o.SlideShow;!r||!i.opts.slideShow||80!==s&&32!==s||e(t.activeElement).is("button,a,input")||(a.preventDefault(),r.toggle())},"beforeClose.fb onDeactivate.fb":function(t,e){var n=e&&e.SlideShow;n&&n.stop()}}),e(t).on("visibilitychange",function(){var n=e.fancybox.getInstance(),o=n&&n.SlideShow;o&&o.isActive&&(t.hidden?o.clear():o.set())})}(document,jQuery),function(t,e){"use strict";var n=function(){for(var e=[["requestFullscreen","exitFullscreen","fullscreenElement","fullscreenEnabled","fullscreenchange","fullscreenerror"],["webkitRequestFullscreen","webkitExitFullscreen","webkitFullscreenElement","webkitFullscreenEnabled","webkitfullscreenchange","webkitfullscreenerror"],["webkitRequestFullScreen","webkitCancelFullScreen","webkitCurrentFullScreenElement","webkitCancelFullScreen","webkitfullscreenchange","webkitfullscreenerror"],["mozRequestFullScreen","mozCancelFullScreen","mozFullScreenElement","mozFullScreenEnabled","mozfullscreenchange","mozfullscreenerror"],["msRequestFullscreen","msExitFullscreen","msFullscreenElement","msFullscreenEnabled","MSFullscreenChange","MSFullscreenError"]],n={},o=0;o<e.length;o++){var i=e[o];if(i&&i[1]in t){for(var a=0;a<i.length;a++)n[e[0][a]]=i[a];return n}}return!1}();if(n){var o={request:function(e){e=e||t.documentElement,e[n.requestFullscreen](e.ALLOW_KEYBOARD_INPUT)},exit:function(){t[n.exitFullscreen]()},toggle:function(e){e=e||t.documentElement,this.isFullscreen()?this.exit():this.request(e)},isFullscreen:function(){return Boolean(t[n.fullscreenElement])},enabled:function(){return Boolean(t[n.fullscreenEnabled])}};e.extend(!0,e.fancybox.defaults,{btnTpl:{fullScreen:'<button data-fancybox-fullscreen class="fancybox-button fancybox-button--fsenter" title="{{FULL_SCREEN}}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/></svg><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M5 16h3v3h2v-5H5zm3-8H5v2h5V5H8zm6 11h2v-3h3v-2h-5zm2-11V5h-2v5h5V8z"/></svg></button>'},fullScreen:{autoStart:!1}}),e(t).on(n.fullscreenchange,function(){var t=o.isFullscreen(),n=e.fancybox.getInstance();n&&(n.current&&"image"===n.current.type&&n.isAnimating&&(n.isAnimating=!1,n.update(!0,!0,0),n.isComplete||n.complete()),n.trigger("onFullscreenChange",t),n.$refs.container.toggleClass("fancybox-is-fullscreen",t),n.$refs.toolbar.find("[data-fancybox-fullscreen]").toggleClass("fancybox-button--fsenter",!t).toggleClass("fancybox-button--fsexit",t))})}e(t).on({"onInit.fb":function(t,e){var i;if(!n)return void e.$refs.toolbar.find("[data-fancybox-fullscreen]").remove();e&&e.group[e.currIndex].opts.fullScreen?(i=e.$refs.container,i.on("click.fb-fullscreen","[data-fancybox-fullscreen]",function(t){t.stopPropagation(),t.preventDefault(),o.toggle()}),e.opts.fullScreen&&!0===e.opts.fullScreen.autoStart&&o.request(),e.FullScreen=o):e&&e.$refs.toolbar.find("[data-fancybox-fullscreen]").hide()},"afterKeydown.fb":function(t,e,n,o,i){e&&e.FullScreen&&70===i&&(o.preventDefault(),e.FullScreen.toggle())},"beforeClose.fb":function(t,e){e&&e.FullScreen&&e.$refs.container.hasClass("fancybox-is-fullscreen")&&o.exit()}})}(document,jQuery),function(t,e){"use strict";var n="fancybox-thumbs";e.fancybox.defaults=e.extend(!0,{btnTpl:{thumbs:'<button data-fancybox-thumbs class="fancybox-button fancybox-button--thumbs" title="{{THUMBS}}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M14.59 14.59h3.76v3.76h-3.76v-3.76zm-4.47 0h3.76v3.76h-3.76v-3.76zm-4.47 0h3.76v3.76H5.65v-3.76zm8.94-4.47h3.76v3.76h-3.76v-3.76zm-4.47 0h3.76v3.76h-3.76v-3.76zm-4.47 0h3.76v3.76H5.65v-3.76zm8.94-4.47h3.76v3.76h-3.76V5.65zm-4.47 0h3.76v3.76h-3.76V5.65zm-4.47 0h3.76v3.76H5.65V5.65z"/></svg></button>'},thumbs:{autoStart:!1,hideOnClose:!0,parentEl:".fancybox-container",axis:"y"}},e.fancybox.defaults);var o=function(t){this.init(t)};e.extend(o.prototype,{$button:null,$grid:null,$list:null,isVisible:!1,isActive:!1,init:function(t){var e=this,n=t.group,o=0;e.instance=t,e.opts=n[t.currIndex].opts.thumbs,t.Thumbs=e,e.$button=t.$refs.toolbar.find("[data-fancybox-thumbs]");for(var i=0,a=n.length;i<a&&(n[i].thumb&&o++,!(o>1));i++);o>1&&e.opts?(e.$button.removeAttr("style").on("click",function(){e.toggle()}),e.isActive=!0):e.$button.hide()},create:function(){var t,o=this,i=o.instance,a=o.opts.parentEl,s=[];o.$grid||(o.$grid=e('<div class="'+n+" "+n+"-"+o.opts.axis+'"></div>').appendTo(i.$refs.container.find(a).addBack().filter(a)),o.$grid.on("click","a",function(){i.jumpTo(e(this).attr("data-index"))})),o.$list||(o.$list=e('<div class="'+n+'__list">').appendTo(o.$grid)),e.each(i.group,function(e,n){t=n.thumb,t||"image"!==n.type||(t=n.src),s.push('<a href="javascript:;" tabindex="0" data-index="'+e+'"'+(t&&t.length?' style="background-image:url('+t+')"':'class="fancybox-thumbs-missing"')+"></a>")}),o.$list[0].innerHTML=s.join(""),"x"===o.opts.axis&&o.$list.width(parseInt(o.$grid.css("padding-right"),10)+i.group.length*o.$list.children().eq(0).outerWidth(!0))},focus:function(t){var e,n,o=this,i=o.$list,a=o.$grid;o.instance.current&&(e=i.children().removeClass("fancybox-thumbs-active").filter('[data-index="'+o.instance.current.index+'"]').addClass("fancybox-thumbs-active"),n=e.position(),"y"===o.opts.axis&&(n.top<0||n.top>i.height()-e.outerHeight())?i.stop().animate({scrollTop:i.scrollTop()+n.top},t):"x"===o.opts.axis&&(n.left<a.scrollLeft()||n.left>a.scrollLeft()+(a.width()-e.outerWidth()))&&i.parent().stop().animate({scrollLeft:n.left},t))},update:function(){var t=this;t.instance.$refs.container.toggleClass("fancybox-show-thumbs",this.isVisible),t.isVisible?(t.$grid||t.create(),t.instance.trigger("onThumbsShow"),t.focus(0)):t.$grid&&t.instance.trigger("onThumbsHide"),t.instance.update()},hide:function(){this.isVisible=!1,this.update()},show:function(){this.isVisible=!0,this.update()},toggle:function(){this.isVisible=!this.isVisible,this.update()}}),e(t).on({"onInit.fb":function(t,e){var n;e&&!e.Thumbs&&(n=new o(e),n.isActive&&!0===n.opts.autoStart&&n.show())},"beforeShow.fb":function(t,e,n,o){var i=e&&e.Thumbs;i&&i.isVisible&&i.focus(o?0:250)},"afterKeydown.fb":function(t,e,n,o,i){var a=e&&e.Thumbs;a&&a.isActive&&71===i&&(o.preventDefault(),a.toggle())},"beforeClose.fb":function(t,e){var n=e&&e.Thumbs;n&&n.isVisible&&!1!==n.opts.hideOnClose&&n.$grid.hide()}})}(document,jQuery),function(t,e){"use strict";function n(t){var e={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;","/":"&#x2F;","`":"&#x60;","=":"&#x3D;"};return String(t).replace(/[&<>"'`=\/]/g,function(t){return e[t]})}e.extend(!0,e.fancybox.defaults,{btnTpl:{share:'<button data-fancybox-share class="fancybox-button fancybox-button--share" title="{{SHARE}}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M2.55 19c1.4-8.4 9.1-9.8 11.9-9.8V5l7 7-7 6.3v-3.5c-2.8 0-10.5 2.1-11.9 4.2z"/></svg></button>'},share:{url:function(t,e){return!t.currentHash&&"inline"!==e.type&&"html"!==e.type&&(e.origSrc||e.src)||window.location},
tpl:'<div class="fancybox-share"><h1>{{SHARE}}</h1><p><a class="fancybox-share__button fancybox-share__button--fb" href="https://www.facebook.com/sharer/sharer.php?u={{url}}"><svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="m287 456v-299c0-21 6-35 35-35h38v-63c-7-1-29-3-55-3-54 0-91 33-91 94v306m143-254h-205v72h196" /></svg><span>Facebook</span></a><a class="fancybox-share__button fancybox-share__button--tw" href="https://twitter.com/intent/tweet?url={{url}}&text={{descr}}"><svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="m456 133c-14 7-31 11-47 13 17-10 30-27 37-46-15 10-34 16-52 20-61-62-157-7-141 75-68-3-129-35-169-85-22 37-11 86 26 109-13 0-26-4-37-9 0 39 28 72 65 80-12 3-25 4-37 2 10 33 41 57 77 57-42 30-77 38-122 34 170 111 378-32 359-208 16-11 30-25 41-42z" /></svg><span>Twitter</span></a><a class="fancybox-share__button fancybox-share__button--pt" href="https://www.pinterest.com/pin/create/button/?url={{url}}&description={{descr}}&media={{media}}"><svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="m265 56c-109 0-164 78-164 144 0 39 15 74 47 87 5 2 10 0 12-5l4-19c2-6 1-8-3-13-9-11-15-25-15-45 0-58 43-110 113-110 62 0 96 38 96 88 0 67-30 122-73 122-24 0-42-19-36-44 6-29 20-60 20-81 0-19-10-35-31-35-25 0-44 26-44 60 0 21 7 36 7 36l-30 125c-8 37-1 83 0 87 0 3 4 4 5 2 2-3 32-39 42-75l16-64c8 16 31 29 56 29 74 0 124-67 124-157 0-69-58-132-146-132z" fill="#fff"/></svg><span>Pinterest</span></a></p><p><input class="fancybox-share__input" type="text" value="{{url_raw}}" onclick="select()" /></p></div>'}}),e(t).on("click","[data-fancybox-share]",function(){var t,o,i=e.fancybox.getInstance(),a=i.current||null;a&&("function"===e.type(a.opts.share.url)&&(t=a.opts.share.url.apply(a,[i,a])),o=a.opts.share.tpl.replace(/\{\{media\}\}/g,"image"===a.type?encodeURIComponent(a.src):"").replace(/\{\{url\}\}/g,encodeURIComponent(t)).replace(/\{\{url_raw\}\}/g,n(t)).replace(/\{\{descr\}\}/g,i.$caption?encodeURIComponent(i.$caption.text()):""),e.fancybox.open({src:i.translate(i,o),type:"html",opts:{touch:!1,animationEffect:!1,afterLoad:function(t,e){i.$refs.container.one("beforeClose.fb",function(){t.close(null,0)}),e.$content.find(".fancybox-share__button").click(function(){return window.open(this.href,"Share","width=550, height=450"),!1})},mobile:{autoFocus:!1}}}))})}(document,jQuery),function(t,e,n){"use strict";function o(){var e=t.location.hash.substr(1),n=e.split("-"),o=n.length>1&&/^\+?\d+$/.test(n[n.length-1])?parseInt(n.pop(-1),10)||1:1,i=n.join("-");return{hash:e,index:o<1?1:o,gallery:i}}function i(t){""!==t.gallery&&n("[data-fancybox='"+n.escapeSelector(t.gallery)+"']").eq(t.index-1).focus().trigger("click.fb-start")}function a(t){var e,n;return!!t&&(e=t.current?t.current.opts:t.opts,""!==(n=e.hash||(e.$orig?e.$orig.data("fancybox")||e.$orig.data("fancybox-trigger"):""))&&n)}n.escapeSelector||(n.escapeSelector=function(t){return(t+"").replace(/([\0-\x1f\x7f]|^-?\d)|^-$|[^\x80-\uFFFF\w-]/g,function(t,e){return e?"\0"===t?"�":t.slice(0,-1)+"\\"+t.charCodeAt(t.length-1).toString(16)+" ":"\\"+t})}),n(function(){!1!==n.fancybox.defaults.hash&&(n(e).on({"onInit.fb":function(t,e){var n,i;!1!==e.group[e.currIndex].opts.hash&&(n=o(),(i=a(e))&&n.gallery&&i==n.gallery&&(e.currIndex=n.index-1))},"beforeShow.fb":function(n,o,i,s){var r;i&&!1!==i.opts.hash&&(r=a(o))&&(o.currentHash=r+(o.group.length>1?"-"+(i.index+1):""),t.location.hash!=="#"+o.currentHash&&(s&&!o.origHash&&(o.origHash=t.location.hash),o.hashTimer&&clearTimeout(o.hashTimer),o.hashTimer=setTimeout(function(){"replaceState"in t.history?(t.history[s?"pushState":"replaceState"]({},e.title,t.location.pathname+t.location.search+"#"+o.currentHash),s&&(o.hasCreatedHistory=!0)):t.location.hash=o.currentHash,o.hashTimer=null},300)))},"beforeClose.fb":function(n,o,i){i&&!1!==i.opts.hash&&(clearTimeout(o.hashTimer),o.currentHash&&o.hasCreatedHistory?t.history.back():o.currentHash&&("replaceState"in t.history?t.history.replaceState({},e.title,t.location.pathname+t.location.search+(o.origHash||"")):t.location.hash=o.origHash),o.currentHash=null)}}),n(t).on("hashchange.fb",function(){var t=o(),e=null;n.each(n(".fancybox-container").get().reverse(),function(t,o){var i=n(o).data("FancyBox");if(i&&i.currentHash)return e=i,!1}),e?e.currentHash===t.gallery+"-"+t.index||1===t.index&&e.currentHash==t.gallery||(e.currentHash=null,e.close()):""!==t.gallery&&i(t)}),setTimeout(function(){n.fancybox.getInstance()||i(o())},50))})}(window,document,jQuery),function(t,e){"use strict";var n=(new Date).getTime();e(t).on({"onInit.fb":function(t,e,o){e.$refs.stage.on("mousewheel DOMMouseScroll wheel MozMousePixelScroll",function(t){var o=e.current,i=(new Date).getTime();e.group.length<2||!1===o.opts.wheel||"auto"===o.opts.wheel&&"image"!==o.type||(t.preventDefault(),t.stopPropagation(),o.$slide.hasClass("fancybox-animated")||(t=t.originalEvent||t,i-n<250||(n=i,e[(-t.deltaY||-t.deltaX||t.wheelDelta||-t.detail)<0?"next":"previous"]())))})}})}(document,jQuery);
if (!Date.now) {
  Date.now = function now() {
    return new Date().getTime();
  };
}

(function (funcName, baseObj) {
  "use strict";

  // The public function name defaults to window.docReady
  // but you can modify the last line of this function to pass in a different object or method name
  // if you want to put them in a different namespace and those will be used instead of
  // window.docReady(...)
  funcName = funcName || "docReady";
  baseObj = baseObj || window;
  var readyList = [];
  var readyFired = false;
  var readyEventHandlersInstalled = false;

  // call this when the document is ready
  // this function protects itself against being called more than once
  function ready() {
    if (!readyFired) {

      // this must be set to true before we start calling callbacks
      readyFired = true;
      for (var i = 0; i < readyList.length; i++) {

        // if a callback here happens to add new ready handlers,
        // the docReady() function will see that it already fired
        // and will schedule the callback to run right after
        // this event loop finishes so all handlers will still execute
        // in order and no new ones will be added to the readyList
        // while we are processing the list
        readyList[i].fn.call(window, readyList[i].ctx);
      }

      // allow any closures held by these functions to free
      readyList = [];
    }
  }

  function readyStateChange() {
    if (document.readyState === "complete") {
      ready();
    }
  }

  // This is the one public interface
  // docReady(fn, context);
  // the context argument is optional - if present, it will be passed
  // as an argument to the callback
  baseObj[funcName] = function (callback, context) {
    if (typeof callback !== "function") {
      throw new TypeError("callback for docReady(fn) must be a function");
    }

    // if ready has already fired, then just schedule the callback
    // to fire asynchronously, but right away
    if (readyFired) {
      setTimeout(function () {
        callback(context);
      }, 1);
      return;
    } else {

      // add the function and context to the list
      readyList.push({fn: callback, ctx: context});
    }

    // if document already ready to go, schedule the ready function to run
    // IE only safe when readyState is "complete", others safe when readyState is "interactive"
    if (document.readyState === "complete" || (!document.attachEvent && document.readyState === "interactive")) {
      setTimeout(ready, 1);
    } else if (!readyEventHandlersInstalled) {

      // otherwise if we don't have event handlers installed, install them
      if (document.addEventListener) {

        // first choice is DOMContentLoaded event
        document.addEventListener("DOMContentLoaded", ready, false);

        // backup is window load event
        window.addEventListener("load", ready, false);
      } else {

        // must be IE
        document.attachEvent("onreadystatechange", readyStateChange);
        window.attachEvent("onload", ready);
      }
      readyEventHandlersInstalled = true;
    }
  }
})("__sharethis__docReady", window);

// Document.querySelectorAll method
// http://ajaxian.com/archives/creating-a-queryselector-for-ie-that-runs-at-native-speed
// Needed for: IE7-
if (!document.querySelectorAll) {
  document.querySelectorAll = function (selectors) {
    var style = document.createElement('style'), elements = [], element;
    document.documentElement.firstChild.appendChild(style);
    document._qsa = [];

    style.styleSheet.cssText = selectors + '{x-qsa:expression(document._qsa && document._qsa.push(this))}';
    window.scrollBy(0, 0);
    style.parentNode.removeChild(style);

    while (document._qsa.length) {
      element = document._qsa.shift();
      element.style.removeAttribute('x-qsa');
      elements.push(element);
    }
    document._qsa = null;
    return elements;
  };
}

// Document.querySelector method
// Needed for: IE7-
if (!document.querySelector) {
  document.querySelector = function (selectors) {
    var elements = document.querySelectorAll(selectors);
    return (elements.length) ? elements[0] : null;
  };
}

if (!Array.isArray) {
  Array.isArray = function (arg) {
    return Object.prototype.toString.call(arg) === '[object Array]';
  };
}

Array.prototype.indexOf || (Array.prototype.indexOf = function (d, e) {
  var a;
  if (null == this) throw new TypeError('"this" is null or not defined');
  var c = Object(this);
  var b = c.length >>> 0;
  if (0 === b) return -1;
  a = +e || 0;
  Infinity === Math.abs(a) && (a = 0);
  if (a >= b) return -1;
  for (a = Math.max(0 <= a ? a : b - Math.abs(a), 0); a < b;) {
    if (a in c && c[a] === d) return a;
    a++;
  }
  return -1
});

(function () {
  var st,
    indexOf = [].indexOf || function (item) {
      for (var i = 0, l = this.length; i < l; i++) {
        if (i in this && this[i] === item) return i;
      }
      return -1;
    };

  if (window.__sharethis__ == null) {
    window.__sharethis__ = {
      v: '6.0.0'
    };
  }

  st = window.__sharethis__;

  st.METRICS = "https://platform-metrics-api.sharethis.com";

  st.API = "https://platform-api.sharethis.com";

  st.SECOND = 1000;

  st.MINUTE = 60 * st.SECOND;

  st.HOUR = 60 * st.MINUTE;

  st.DAY = 24 * st.HOUR;

  st.WEEK = 7 * st.DAY;

  st.BORDER_BOX = "-moz-box-sizing: border-box;\n-webkit-box-sizing: border-box;\nbox-sizing: border-box;";

  st.BORDER_RADIUS = function (radius) {
    return "-moz-border-radius: " + (st.px(radius)) + ";\n-webkit-border-radius: " + (st.px(radius)) + ";\nborder-radius: " + (st.px(radius)) + ";";
  };

  st.BOX_SHADOW = function (value) {
    return "-moz-box-shadow: " + value + ";\n-webkit-box-shadow: " + value + ";\nbox-shadow: " + value + ";";
  };

  st.FLEX = "-moz-flex: 1;\n-ms-flex: 1;\n-webkit-flex: 1;\nflex: 1;";

  st.FONT_FAMILY = "font-family: \"Helvetica Neue\", Verdana, Helvetica, Arial, sans-serif;";

  st.TRANSFORM = function (value) {
    return "-ms-transform: " + value + ";\n-webkit-transform: " + value + ";\ntransform: " + value + ";";
  };

  st.TRANSITION = function (properties, duration) {
    var i, len, property, value;
    if (properties == null) {
      properties = ['all'];
    }
    if (duration == null) {
      duration = '0.2s';
    }
    value = [];
    for (i = 0, len = properties.length; i < len; i++) {
      property = properties[i];
      value.push(property + " " + duration + " ease-in");
    }
    value = value.join(', ');
    return "-moz-transition: " + value + "; -ms-transition: " + value + "; -o-transition: " + value + "; -webkit-transition: " + value + "; transition: " + value + ";";
  };

  st._uid = 0;

  st.uid = function () {
    return ++st._uid;
  };

  st.cache = {};

  st.get = function (key) {
    return st.cache[key];
  };

  st.set = function (key, val) {
    return st.cache[key] = val;
  };

  st.has = function (key) {
    return st.cache[key] != null;
  };

  st.addClass = function ($el, names) {
    var current, i, len, name;
    current = ($el.className || '').split(' ');
    if (typeof names === 'string') {
      names = [names];
    }
    for (i = 0, len = names.length; i < len; i++) {
      name = names[i];
      if ((name != null) && indexOf.call(current, name) < 0) {
        current.push(name);
      }
    }
    return $el.className = current.join(' ');
  };

  st.addEventListener = function ($el, event, callback) {
    if (!($el && event && callback)) {
      return;
    }
    if ($el.addEventListener) {
      return $el.addEventListener(event, callback, false);
    } else if ($el.attachEvent) {
      return $el.attachEvent("on" + event, callback);
    } else {
      return $el["on" + event] = callback;
    }
  };

  st.capitalize = function (str) {
    return "" + (str.charAt(0).toUpperCase()) + (str.substring(1).toLowerCase());
  };

  st.copy = function () {
    var selection;
    selection = typeof window.getSelection === "function" ? window.getSelection() : void 0;
    if (!selection || selection.isCollapsed) {
      return;
    }
    selection = selection.toString();
    if (selection.length > 500) {
      selection = selection.slice(0, 497) + "...";
    }
    if (selection.length > 0) {
      return st.log({
        copy_text: selection,
        destinations: "copy",
        event: 'share',
        url: st.href
      });
    }
  };

  st.close = function ($el) {
    st.removeClass(document.body, 'st-body-no-scroll');
    if (!$el) {
      return;
    }
    st.addClass($el, 'st-hidden');
    return setTimeout((function () {
      return st.remove($el);
    }), 200);
  };

  st.css = function (css) {
    var head, s;
    head = document.getElementsByTagName('head')[0];
    s = document.createElement('style');
    s.setAttribute('type', 'text/css');
    if (s.styleSheet) {
      s.styleSheet.cssText = css;
    } else {
      s.appendChild(document.createTextNode(css));
    }
    return head.appendChild(s);
  };

  st.ecommerce = function () {
    var ecommerce, has_ldjson, has_og, has_price;
    has_ldjson = st.meta["@type"] === "Product";
    has_og = st.meta["og:type"] === "product";
    has_price = st.getMeta(['og:price:amount', 'price', 'product:price:amount']);
    if (has_ldjson || has_og || has_price) {
      ecommerce = JSON.stringify(st.omit({
        availability: st.getMeta(["og:availability", "product:availability", "availability"]),
        brand: st.getMeta(["brand", "og:site_name"]),
        category: st.getMeta(["category"]),
        currency: st.getMeta(["og:price:currency", "product:price:currency", "priceCurrency"]),
        description: st.getMeta(["og:description", "twitter:description", "description"]),
        image: st.getMeta(["og:image:secure_url", "og:image", "twitter:image"]),
        mpn: st.getMeta(["mpn"]),
        name: st.getMeta(["og:title", "twitter:title", "name"]),
        price: st.getMeta(["og:price:amount", "product:price:amount", "price"]),
        rating: st.getMeta(["og:rating", "ratingValue"]),
        reviews: st.getMeta(["reviewCount", "ratingCount"]),
        sku: st.getMeta(["sku"])
      }));
      st.log({
        event: 'ecommerce_pview',
        ecommerce: ecommerce
      });
      st.addEventListener(document, "click", function (e) {
        var classes, cls, config, event, href, i, len;
        if (!(e != null ? e.target : void 0)) {
          return true;
        }
        if (e.target.tagName === "A") {
          href = e.target.getAttribute('href') || '';
          if (new RegExp("/cart$").test(href)) {
            st.log({
              event: "view_cart",
              ecommerce: ecommerce
            });
            return true;
          }
        }
        config = {
          add_to_cart: ["add_to_cart", "add-to-cart", "addtocart"],
          add_to_wishlist: ["save-for-later", "wishlist"],
          buy: ["payment-button"]
        };
        for (event in config) {
          classes = config[event];
          for (i = 0, len = classes.length; i < len; i++) {
            cls = classes[i];
            if (st.hasClassOrId(e.target, cls)) {
              st.log({
                event: event,
                ecommerce: ecommerce
              });
              return true;
            }
          }
        }
        return true;
      });
    }
    return true;
  };

  st.emit = function (event, data) {
    var handler, i, len, ref, ref1, results;
    ref1 = ((ref = st.handlers) != null ? ref[event] : void 0) || [];
    results = [];
    for (i = 0, len = ref1.length; i < len; i++) {
      handler = ref1[i];
      results.push(handler(data));
    }
    return results;
  };

  st.formatNumber = function (value) {
    if (value > 1000000) {
      return (Math.round(10 * (value / 1000000)) / 10) + "m";
    }
    if (value > 100000) {
      return (Math.round(value / 1000)) + "k";
    }
    if (value > 1000) {
      return (Math.round(10 * (value / 1000)) / 10) + "k";
    }
    return "" + value;
  };

  st.getCookie = function (name) {
    var values;
    values = document.cookie.match("(^|;)\\s*" + name + "\\s*=\\s*([^;]+)");
    if (values) {
      return values.pop();
    }
    return null;
  };

  st.getDescription = function () {
    return st.getMeta(['og:description', 'twitter:description', 'description', 'Description']);
  };

  st.getImage = function () {
    return st.getMeta(['og:image:secure_url', 'og:image', 'twitter:image']);
  };

  st.getMeta = function (types) {
    var i, len, type;
    for (i = 0, len = types.length; i < len; i++) {
      type = types[i];
      if ((st.meta[type] != null) && typeof st.meta[type] !== 'object') {
        return "" + st.meta[type];
      }
    }
    return '';
  };

  st.getScrollbarWidth = function () {
    var inner, outer, scrollbar_width;
    outer = document.createElement('div');
    outer.style.visibility = 'hidden';
    outer.style.width = '100px';
    outer.style.msOverflowStyle = 'scrollbar';
    outer.style.overflow = 'scroll';
    document.body.appendChild(outer);
    inner = document.createElement('div');
    inner.style.width = '100%';
    outer.appendChild(inner);
    scrollbar_width = outer.offsetWidth - inner.offsetWidth;
    outer.parentNode.removeChild(outer);
    return scrollbar_width;
  };

  st.getScrollDepth = function () {
    var body, body_height, de, depth, percentage, window_height;
    de = document.documentElement;
    body = document.body;
    body_height = Math.max.apply(Math, [body.scrollHeight || 0, body.offsetHeight || 0, de.clientHeight || 0, de.scrollHeight || 0, de.offsetHeight || 0]);
    window_height = st.getWindowSize().height;
    depth = window.pageYOffset || (de || body.parentNode || body).scrollTop;
    percentage = Math.floor(100 * (window_height + depth) / body_height);
    return percentage;
  };

  st.getShareLabel = function (network, language) {
    var value;
    if (language == null) {
      language = 'en';
    }
    value = '';
    switch (network) {
      case 'blm':
        value = st.i18n['Support BLM'][language];
        break;
      case 'email':
        value = st.i18n['email'][language];
        break;
      case 'gmail':
        value = st.i18n['gmail'][language];
        break;
      case 'flipboard':
        value = st.i18n['flip'][language];
        break;
      case 'googlebookmarks':
        value = st.i18n['bookmark'][language];
        break;
      case 'pinterest':
        value = st.i18n['pin'][language];
        break;
      case 'print':
        value = st.i18n['print'][language];
        break;
      case 'snapchat':
        value = st.i18n['snapchat'][language];
        break;
      case 'twitter':
        value = st.i18n['tweet'][language];
        break;
      case 'yahoomail':
        value = st.i18n['email'][language];
        break;
      default:
        value = st.i18n['share'][language];
    }
    if (network === 'blm') {
      return value;
    }
    return st.capitalize(value);
  };

  st.getTitle = function () {
    return st.getMeta(['og:title', 'twitter:title']) || document.title;
  };

  st.getQuerystring = function (url) {
    var a;
    a = document.createElement('a');
    a.setAttribute('href', url);
    return a.search;
  };

  st.getWindowSize = function () {
    var body, documentElement, innerHeight, innerWidth;
    body = document.body, documentElement = document.documentElement;
    innerHeight = window.innerHeight, innerWidth = window.innerWidth;
    return {
      height: innerHeight || documentElement.clientHeight || body.clientHeight,
      width: innerWidth || documentElement.clientWidth || body.clientWidth
    };
  };

  st.hasClass = function ($el, name) {
    var re;
    re = new RegExp(name);
    return re.test(($el.className || '').toLowerCase());
  };

  st.hasClassOrId = function ($el, name) {
    var i, len, re, ref, str;
    re = new RegExp(name);
    ref = [$el.className, $el.id];
    for (i = 0, len = ref.length; i < len; i++) {
      str = ref[i];
      if (typeof str !== 'string') {
        continue;
      }
      if (re.test((str || '').toLowerCase())) {
        return true;
      }
    }
    return false;
  };

  st.hasCookies = (function () {
    var has_cookies, key;
    key = '__sharethis_cookie_test__';
    document.cookie = key + "=1;";
    has_cookies = document.cookie.indexOf(key) > -1;
    document.cookie = key + '=; expires=Thu, 01 Jan 1970 00:00:01 GMT;';
    return has_cookies;
  })();

  st.hasLocalStorage = (function () {
    var key;
    key = '__sharethis_local_storage_test__';
    try {
      localStorage.setItem(key, 'hello world');
      localStorage.removeItem(key);
      return true;
    } catch (error1) {
      return false;
    }
  })();

  st.hem = function (data) {
    var params;
    st._hem = data;
    if ((data == null) || (data.sha1 == null) || (data.sha256 == null) || (data.md5 == null)) {
      return 'Not valid data input';
    }
    params = {
      hem_sha1: data.sha1,
      hem_sha256: data.sha256,
      hem_md5: data.md5
    };
    st.send("https://sync.sharethis.com/powr/hem?" + st.qs(params));
  };

  st.hostname = function (url) {
    var a;
    if (url == null) {
      url = st.href;
    }
    a = document.createElement('a');
    a.setAttribute('href', url);
    return a.hostname;
  };

  st.ibl = function () {
    var blacklist, domain, hostname, href, i, len, protocol;
    href = document.referrer;
    if (href) {
      hostname = st.hostname(href) || '';
      protocol = st.protocol(href) || '';
      if (protocol === 'android-app:') {
        return true;
      }
      blacklist = ['aol', 'bing', 'bs.to', 'facebook', 'google', 'yahoo', 'yandex', document.location.hostname];
      for (i = 0, len = blacklist.length; i < len; i++) {
        domain = blacklist[i];
        if (hostname.indexOf(domain) > -1) {
          return true;
        }
      }
      st.log({
        event: 'ibl',
        title: "",
        url: href
      });
    }
    return true;
  };

  st.img = function (name) {
    var alt;
    if (!name) {
      return;
    }
    alt = (name.replace('.svg', '').replace('.png', '')) + " sharing button";
    return "<img alt='" + alt + "' src='https://platform-cdn.sharethis.com/img/" + name + "' />";
  };

  st.incLocalStorageShares = function (network, count_url) {
    var all_counts, network_count, ref, ref1, ref2, ref3, ref4, ref5, total;
    all_counts = st.storage.get("st_shares_" + count_url);
    if (all_counts) {
      network_count = (((ref = all_counts[network]) != null ? ref.value : void 0) + 1) || 0;
      total = (((ref1 = all_counts["total"]) != null ? ref1.value : void 0) + 1) || 0;
      if ((ref2 = all_counts[network]) != null) {
        ref2.value = network_count;
      }
      if ((ref3 = all_counts[network]) != null) {
        ref3.label = st.formatNumber(network_count);
      }
      if ((ref4 = all_counts["total"]) != null) {
        ref4.value = total;
      }
      if ((ref5 = all_counts["total"]) != null) {
        ref5.label = st.formatNumber(total);
      }
      all_counts["update_time"] = Math.round(new Date() / 1000);
      return st.storage.set("st_shares_" + count_url, all_counts);
    }
  };

  st.inc = function ($el) {
    var value;
    value = st.parseNumber($el.innerText);
    $el.innerText = st.formatNumber(value + 1);
    st.addClass($el, 'st-grow');
    return setTimeout((function () {
      return st.removeClass($el, 'st-grow');
    }), 400);
  };

  st.isEnter = function (e) {
    return e.which === 13 || e.keyCode === 13;
  };

  st.isEsc = function (e) {
    var ref;
    return ((ref = e.key) === 'Escape' || ref === 'Esc') || e.keyCode === 27;
  };

  st.isValidEmail = function (email) {
    var re;
    re = /[^\.\s@][^\s@]*(?!\.)@[^\.\s@]+(?:\.[^\.\s@]+)*/;
    return re.test(email);
  };

  st.js = function (url, id) {
    var $el, first;
    $el = document.createElement('script');
    $el.async = 1;
    $el.src = url;
    if (id) {
      $el.id = id;
    }
    first = document.getElementsByTagName('script')[0];
    return first.parentNode.insertBefore($el, first);
  };

  st.ldjson = (function () {
    var el, i, item, len, raw;
    el = document.querySelector('script[type="application/ld+json"]');
    if (el) {
      try {
        raw = JSON.parse(el.innerText);
        if (!Array.isArray(raw)) {
          raw = [raw];
        }
        for (i = 0, len = raw.length; i < len; i++) {
          item = raw[i];
          if (item["@type"] === "Product") {
            if (item.offers && !Array.isArray(item.offers)) {
              item.offers = [item.offers];
            }
            if (item.brand) {
              item.brand = item.brand.name || item.brand;
            }
            if (item.category && Array.isArray(item.category)) {
              item.category = item.category.join(";");
            }
            return item;
          }
        }
        return null;
      } catch (error1) {

      }
    }
    return null;
  })();

  st.loadPixel = function () {
    var domain, rnd, src;
    domain = window.location.hostname;
    rnd = (new Date()).getTime();
    src = "https://t.sharethis.com/1/k/t.dhj?" + st.qs({
      cid: 'c010',
      cls: 'B',
      dmn: domain,
      gdpr_consent: st.gdpr_consent,
      gdpr_domain: st.gdpr_consent && st.gdpr_domain,
      rnd: rnd
    });
    return st.js(src, 'pxscrpt');
  };

  if (st.loader == null) {
    st.loader = {};
  }

  st.load = function (product, config) {
    var base;
    return typeof (base = st.loader)[product] === "function" ? base[product](config) : void 0;
  };

  if (st.load_counts_cache == null) {
    st.load_counts_cache = {};
  }

  st.loadCounts = function (options, next) {
    var base, ourl, ref, ref1, ref2;
    if (!next) {
      ref = [{}, options], options = ref[0], next = ref[1];
    }
    if (options.url == null) {
      options.url = st.href;
    }
    ourl = options.url;
    if ((base = st.load_counts_cache)[ourl] == null) {
      base[ourl] = {
        callbacks: [next],
        response: null,
        status: 'init'
      };
    }
    if (((ref1 = st.load_counts_cache[ourl]) != null ? ref1.status : void 0) === 'complete') {
      return next(st.load_counts_cache[ourl].response);
    }
    if (((ref2 = st.load_counts_cache[ourl]) != null ? ref2.status : void 0) === 'in-progress') {
      return st.load_counts_cache[ourl].callbacks.push(next);
    }
    st.load_counts_cache[ourl].status = 'in-progress';
    return st.js("https://count-server.sharethis.com/v2.0/get_counts?" + st.qs({
      cb: "window.__sharethis__.cb",
      url: ourl
    }));
  };

  st.cb = function (resp) {
    var callback, clicks, counts, i, j, len, len1, local_count, network, ourl, reaction, reactions, ref, ref1, shares,
      total, update_time, value;
    if (resp == null) {
      resp = {};
    }
    clicks = resp.clicks, ourl = resp.ourl, reactions = resp.reactions, shares = resp.shares, total = resp.total, update_time = resp.update_time;
    counts = {};
    for (reaction in st.REACTIONS || {}) {
      value = (reactions != null ? reactions[reaction] : void 0) || 0;
      counts[reaction] = {
        value: value,
        label: st.formatNumber(value)
      };
    }
    ref = st.networks || [];
    for (i = 0, len = ref.length; i < len; i++) {
      network = ref[i];
      value = ((clicks != null ? clicks[network] : void 0) || 0) + ((shares != null ? shares[network] : void 0) || 0);
      counts[network] = {
        value: value,
        label: st.formatNumber(value)
      };
    }
    counts['total'] = {
      value: total,
      label: st.formatNumber(total)
    };
    counts["update_time"] = update_time;
    local_count = st.storage.get("st_shares_" + ourl);
    if (update_time < (local_count != null ? local_count.update_time : void 0)) {
      counts = local_count;
    }
    st.load_counts_cache[ourl].response = counts;
    st.load_counts_cache[ourl].status = 'complete';
    st.storage.set("st_shares_" + ourl, counts);
    ref1 = st.load_counts_cache[ourl].callbacks;
    for (j = 0, len1 = ref1.length; j < len1; j++) {
      callback = ref1[j];
      callback(counts);
    }
    return st.load_counts_cache[ourl].callbacks = [];
  };

  st.log = function (data, url) {
    var log, ref;
    if (url == null) {
      url = "https://l.sharethis.com/log";
    }
    log = function () {
      var fpestid, page_info, ref, ref1, ref2, ref3, ref4, ref5, ref6, ref7;
      data.fcmp = typeof window.__cmp === 'function';
      data.fcmpv2 = typeof window.__tcfapi === 'function';
      data.has_segmentio = typeof (window.analytics && window.analytics.identify) === 'function';
      data.product = st.product;
      data.publisher = st.property;
      data.account = st.account;
      data.ssb = st.ssb;
      data.refDomain = st.hostname(window.document.referrer);
      data.refQuery = st.getQuerystring(window.document.referrer);
      data.source = 'sharethis.js';
      if (data.title == null) {
        data.title = st.getTitle();
      }
      data.ts = Date.now();
      data.sop = true;
      data.cms = st.cms;
      data.gdpr_consent = st.gdpr_consent;
      data.gdpr_domain = st.gdpr_domain;
      data.gdpr_method = st.gdpr_method;
      data.usprivacy = st.usprivacy;
      fpestid = st.getCookie("fpestid");
      try {
        if (!fpestid) {
          fpestid = localStorage.getItem("fpestid");
        }
      } catch (error1) {
      }
      if (fpestid) {
        data.fpestid = fpestid;
      }
      if (data.description == null) {
        data.description = st.getDescription();
      }
      data.ua = (ref = st.ua_fields) != null ? ref.ua : void 0;
      data.ua_full_version_list = (ref1 = st.ua_fields) != null ? ref1.ua_full_version_list : void 0;
      data.ua_mobile = (ref2 = st.ua_fields) != null ? ref2.ua_mobile : void 0;
      data.ua_model = (ref3 = st.ua_fields) != null ? ref3.ua_model : void 0;
      data.ua_platform = (ref4 = st.ua_fields) != null ? ref4.ua_platform : void 0;
      data.ua_platform_version = (ref5 = st.ua_fields) != null ? ref5.ua_platform_version : void 0;
      page_info = ((ref6 = window.__stdos__) != null ? (ref7 = ref6.data) != null ? ref7.pageInfo : void 0 : void 0) || {};
      if (page_info.override) {
        data.override = page_info.override;
      }
      return st.send(url + "?" + st.qs(data));
    };
    if (st != null ? (ref = st.consent_queue) != null ? ref.initialized : void 0 : void 0) {
      log();
      return;
    }
    if (st.consent_queue == null) {
      st.consent_queue = {
        functions: []
      };
    }
    return st.consent_queue.functions.push(log);
  };

  st.logGoogleAnalyticsEvent = function (category, action, label) {
    var _gaq, ga;
    ga = window.ga, _gaq = window._gaq;
    if (ga) {
      return ga('send', 'event', category, action, label);
    } else if (_gaq) {
      return _gaq.push(['_trackEvent', category, action, label]);
    }
  };

  st.meta = (function () {
    var el, i, item, j, k, key, len, len1, offer, ref, ref1, ref2, v;
    item = {};
    ref = document.querySelectorAll("meta,[itemprop]");
    for (i = 0, len = ref.length; i < len; i++) {
      el = ref[i];
      key = el.getAttribute('property') || el.getAttribute('name') || el.getAttribute('itemprop');
      if (key) {
        if (item[key] == null) {
          item[key] = el.getAttribute('content') || el.getAttribute("href") || el.innerText;
        }
      }
    }
    try {
      if (st.ldjson) {
        ref1 = st.ldjson;
        for (k in ref1) {
          v = ref1[k];
          if (item[k] == null) {
            item[k] = v;
          }
        }
        if (st.ldjson.offers) {
          ref2 = st.ldjson.offers;
          for (j = 0, len1 = ref2.length; j < len1; j++) {
            offer = ref2[j];
            for (k in offer) {
              v = offer[k];
              if (item[k] == null) {
                item[k] = v;
              }
            }
          }
        }
      }
    } catch (error1) {

    }
    return item;
  })();

  st.newElement = function (parent) {
    var $el, id;
    if (parent === void 0) {
      parent = document.body;
    }
    $el = document.createElement('div');
    id = "st-el-" + (st.uid());
    $el.setAttribute('id', id);
    if (parent) {
      parent.appendChild($el);
    }
    return {
      $el: $el,
      id: id
    };
  };

  st.obl = function (e) {
    var href, prefix, ref;
    if ((e != null ? (ref = e.target) != null ? ref.tagName : void 0 : void 0) === 'A') {
      href = e.target.getAttribute('href') || '';
      prefix = href.slice(0, href.indexOf(':'));
      if (href.slice(0, 4) === 'http' && e.target.hostname !== document.location.hostname) {
        st.log({
          event: 'obl',
          title: "",
          url: href
        });
      }
    }
    return true;
  };

  st.omit = function (obj) {
    var k, res, v;
    res = {};
    for (k in obj) {
      v = obj[k];
      if (v) {
        res[k] = v;
      }
    }
    return res;
  };

  st.on = function (event, callback) {
    var base;
    if (st.handlers == null) {
      st.handlers = [];
    }
    if ((base = st.handlers)[event] == null) {
      base[event] = [];
    }
    return st.handlers[event].push(callback);
  };

  st.open = function (url) {
    var h, w, wh, ww;
    if (!url) {
      return;
    }
    if (st.mobile) {
      return window.open(url, '_blank');
    } else if (url.indexOf('mailto:') > -1 || url.indexOf('viber') > -1) {
      return document.location = url;
    } else {
      wh = st.getWindowSize().height;
      ww = st.getWindowSize().width;
      h = Math.min(600, .6 * wh);
      w = Math.min(800, .8 * ww);
      return window.open(url, '', ["height=" + h, "left=" + ((ww - w) / 2), "top=" + ((wh - h) / 2), "width=" + w, 'status=1', 'toolbar=0'].join(','));
    }
  };

  st.parseNumber = function (value) {
    var multiplier;
    multiplier = 1;
    if (value.indexOf('k') > -1) {
      multiplier = 1000;
    }
    if (value.indexOf('m') > -1) {
      multiplier = 1000000;
    }
    value = value.replace(/[km,]/g, '');
    return multiplier * parseInt(value, 10) || 0;
  };

  st.position = function ($el, container) {
    var _container, _el;
    if (container == null) {
      container = window;
    }
    _el = $el.getBoundingClientRect();
    if (container === window) {
      return {
        left: _el.left + window.scrollX,
        top: _el.top + window.scrollY
      };
    } else {
      _container = container.getBoundingClientRect();
      return {
        left: _el.left - _container.left + container.scrollLeft,
        top: _el.top - _container.top + container.scrollTop
      };
    }
  };

  st.protocol = function (url) {
    var a;
    if (url == null) {
      url = st.href;
    }
    a = document.createElement('a');
    a.setAttribute('href', url);
    return a.protocol;
  };

  st.px = function (value) {
    if (typeof value === 'string') {
      return value;
    }
    return (Math.floor(value)) + "px";
  };

  st.qs = function (params) {
    var k, v;
    return ((function () {
      var results;
      results = [];
      for (k in params) {
        v = params[k];
        if (v != null) {
          results.push(k + "=" + (encodeURIComponent(v)));
        }
      }
      return results;
    })()).join('&');
  };

  st.react = function (arg) {
    var reaction, url;
    reaction = arg.reaction, url = arg.url;
    if (url == null) {
      url = st.href;
    }
    st.logGoogleAnalyticsEvent('ShareThis', reaction, url);
    return st.log({
      event: 'reaction',
      reactionType: reaction,
      url: url
    });
  };

  st.remove = function ($el) {
    if (!($el != null ? $el.parentNode : void 0)) {
      return;
    }
    return $el.parentNode.removeChild($el);
  };

  st.removeClass = function ($el, name) {
    return $el.className = $el.className.replace(name, '');
  };

  st.removeEventListener = function ($el, event, callback) {
    if (!($el && event && callback)) {
      return;
    }
    if ($el.removeEventListener) {
      return $el.removeEventListener(event, callback, false);
    } else if ($el.detachEvent) {
      return $el.detachEvent("on" + event, callback);
    } else {
      return $el["on" + event] = null;
    }
  };

  st.send = function (resource, params, next) {
    var img;
    if (params) {
      resource = resource + "?" + (st.qs(params));
    }
    img = new Image(1, 1);
    img.src = resource;
    img.onload = function () {
      return typeof next === "function" ? next(true) : void 0;
    };
    return img.onerror = function () {
      return typeof next === "function" ? next(false) : void 0;
    };
  };

  st.setCookie = function (name, value, days) {
    var date, expires;
    if (days) {
      date = new Date();
      date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
      expires = "; expires=" + (date.toGMTString());
    } else {
      expires = "";
    }
    return document.cookie = name + "=" + value + expires + "; path=/";
  };

  st.share = function (config) {
    var channel_is_ssb, channels_displayed, copybutton, copymessage, count_url, description, hostname, image,
      is_android, is_ios, message, network, product, redirects, run, share_url, short_url, subject, title, url,
      username, wechat;
    if (config == null) {
      config = {};
    }
    channel_is_ssb = config.channel_is_ssb, channels_displayed = config.channels_displayed, count_url = config.count_url, subject = config.subject, share_url = config.share_url, short_url = config.short_url, url = config.url, description = config.description, image = config.image, message = config.message, network = config.network, title = config.title, username = config.username;
    channel_is_ssb = false;
    if (channels_displayed == null) {
      channels_displayed = JSON.stringify([]);
    }
    count_url = count_url || url || st.href;
    if (description == null) {
      description = st.getDescription();
    }
    if (image == null) {
      image = st.getImage();
    }
    share_url = share_url || short_url || url || st.href;
    if (title == null) {
      title = st.getTitle();
    }
    if (url == null) {
      url = count_url;
    }
    if (network === 'sharethis') {
      return st.load('share-all', {
        count_url: count_url,
        description: description,
        image: image,
        share_url: share_url,
        short_url: short_url,
        title: title,
        url: url,
        username: username
      });
    }
    st.incLocalStorageShares(network, count_url);
    st.logGoogleAnalyticsEvent('ShareThis', network, count_url);
    st.log({
      channel_is_ssb: channel_is_ssb,
      channels_displayed: channels_displayed,
      destinations: network,
      event: 'share',
      title: title,
      url: count_url
    });
    st.emit('share', {
      count_url: count_url,
      description: description,
      image: image,
      message: message,
      share_url: share_url,
      title: title,
      url: url,
      username: username
    });
    if (network === 'wechat') {
      if (st.mobile) {
        return st.load('share-wechat-mobile', {
          url: share_url
        });
      } else {
        wechat = "https://api.qrserver.com/v1/create-qr-code/?" + st.qs({
          size: "154x154",
          data: share_url
        });
        st.open(wechat);
      }
    }
    if (network === 'print') {
      st.emit('print', {
        count_url: count_url,
        description: description,
        image: image,
        message: message,
        share_url: share_url,
        title: title,
        url: url,
        username: username
      });
      return window.print();
    }
    if (network === 'copy') {
      navigator.clipboard.writeText(window.location.href);
      copybutton = document.querySelector('div[data-network="copy"]');
      if (copybutton) {
        copymessage = document.createElement('span');
        copymessage.innerText = 'URL Copied!';
        copymessage.className = 'copy-notify';
        copymessage.style.opacity = '1';
        copymessage.style.width = '100px';
        copymessage.style.transition = 'all .6s';
        copybutton.append(copymessage);
        run = function () {
          copymessage.style.opacity = '0';
          copymessage.style.minWidth = '0';
          copymessage.style.width = '0';
          copymessage.style.padding = '0';
          copymessage.style.overflow = 'hidden';
          run = function () {
            return copymessage.remove();
          };
          return setTimeout(run, 1000);
        };
        setTimeout(run, 1500);
      }
    }
    hostname = document.location.hostname;
    product = st.product;
    is_ios = /iPad|iPhone|iPod/.test(navigator.userAgent);
    is_android = /Android/i.test(navigator.userAgent);
    redirects = {
      blm: "https://secure.actblue.com/donate/ms_blm_homepage_2019",
      blogger: "https://www.blogger.com/blog-this.g?" + st.qs({
        n: title,
        t: description,
        u: share_url
      }),
      buffer: "https://buffer.com/add?" + st.qs({
        text: title,
        url: share_url
      }),
      diaspora: "https://share.diasporafoundation.org/?" + st.qs({
        title: title,
        url: share_url
      }),
      delicious: "https://del.icio.us/save?" + st.qs({
        provider: 'sharethis',
        title: title,
        url: share_url,
        v: 5
      }),
      digg: "https://digg.com/submit?" + st.qs({
        url: share_url
      }),
      diigo: "https://www.diigo.com/post?" + st.qs({
        title: title,
        url: share_url
      }),
      douban: "http://www.douban.com/recommend/?" + st.qs({
        title: title,
        url: share_url
      }),
      email: "mailto:?" + st.qs({
        subject: subject || "I'd like to share a link with you",
        body: message || ("" + url)
      }),
      evernote: "http://www.evernote.com/clip.action?" + st.qs({
        title: title,
        url: share_url
      }),
      facebook: "https://www.facebook.com/sharer.php?" + st.qs({
        t: title,
        u: share_url
      }),
      fark: "https://www.fark.com/submit?" + st.qs({
        new_url: share_url
      }),
      flipboard: "https://share.flipboard.com/bookmarklet/popout?" + st.qs({
        ext: 'sharethis',
        title: title,
        url: share_url,
        utm_campaign: 'widgets',
        utm_content: hostname,
        utm_source: 'sharethis',
        v: 2
      }),
      foursquare: 'https://foursquare.com/intent/venue/' + title,
      gab: "https://gab.com/compose?url=" + share_url,
      getpocket: "https://getpocket.com/edit?" + st.qs({
        url: share_url
      }),
      gmail: "https://mail.google.com/mail/?view=cm&" + st.qs({
        to: '',
        su: title,
        body: share_url,
        bcc: '',
        cc: ''
      }),
      goodreads: "https://www.goodreads.com/quotes?" + st.qs({
        'quote[url]': share_url
      }),
      googlebookmarks: "https://www.google.com/bookmarks/mark?" + st.qs({
        op: 'edit',
        bkmk: share_url,
        title: title,
        annotation: description
      }),
      hackernews: "https://news.ycombinator.com/submitlink?" + st.qs({
        u: share_url,
        t: title
      }),
      houzz: "https://www.houzz.com/imageClipperUpload?" + st.qs({
        link: share_url,
        source: 'link',
        hzid: ''
      }),
      instapaper: "http://www.instapaper.com/edit?" + st.qs({
        url: share_url,
        title: title,
        description: description
      }),
      iorbix: "https://iorbix.com/m-share?" + st.qs({
        url: share_url,
        title: title
      }),
      kakao: "https://story.kakao.com/share?" + st.qs({
        url: share_url
      }),
      kindleit: "https://pushtokindle.fivefilters.org/send.php?" + st.qs({
        url: share_url
      }),
      kooapp: "https://www.kooapp.com/create?" + st.qs({
        title: title,
        link: share_url
      }),
      line: "https://lineit.line.me/share/ui?" + st.qs({
        url: share_url,
        text: title || description
      }),
      linkedin: "https://www.linkedin.com/shareArticle?" + st.qs({
        title: title,
        url: share_url
      }),
      livejournal: "https://www.livejournal.com/update.bml?" + st.qs({
        event: share_url,
        subject: title
      }),
      mailru: "https://connect.mail.ru/share?" + st.qs({
        share_url: share_url
      }),
      mailru: "https://connect.mail.ru/share?" + st.qs({
        share_url: share_url
      }),
      meneame: "https://meneame.net/submit.php?" + st.qs({
        url: share_url
      }),
      messenger: {
        "true": "fb-messenger://share/?" + st.qs({
          link: share_url,
          app_id: 291494419107518
        }),
        "false": "https://www.facebook.com/dialog/send?" + st.qs({
          link: share_url,
          app_id: 291494419107518,
          redirect_uri: "https://www.sharethis.com"
        })
      }[st.mobile],
      microsoftteams: "https://teams.microsoft.com/l/entity/com.microsoft.teamspace.tab.url.share?" + st.qs({
        webUrl: share_url,
        appName: title
      }),
      naver: "http://share.naver.com/web/shareView.nhn?" + st.qs({
        url: share_url,
        title: title
      }),
      nextdoor: "https://nextdoor.com/sharekit/?" + st.qs({
        source: share_url,
        body: title
      }),
      odnoklassniki: "https://connect.ok.ru/dk?" + st.qs({
        'st.cmd': 'WidgetSharePreview',
        'st.shareUrl': share_url
      }),
      outlook: "https://outlook.live.com/mail/deeplink/compose?" + st.qs({
        path: 'mail inbox',
        subject: subject || "I'd like to share a link with you",
        body: message || ("" + url)
      }),
      pinboard: "https://pinboard.in/add?" + st.qs({
        url: share_url,
        title: title
      }),
      pinterest: "https://pinterest.com/pin/create/button/?" + st.qs({
        description: title,
        media: image,
        url: share_url
      }),
      plurk: "http://www.plurk.com/?" + st.qs({
        qualifier: 'shares',
        status: share_url
      }),
      qzone: "http://sns.qzone.qq.com/cgi-bin/qzshare/cgi_qzshare_onekey?" + st.qs({
        url: share_url
      }),
      reddit: "https://reddit.com/submit?" + st.qs({
        title: title,
        url: share_url
      }),
      refind: "https://refind.com?" + st.qs({
        url: share_url
      }),
      renren: "http://widget.renren.com/dialog/share?" + st.qs({
        resourceUrl: share_url,
        srcUrl: share_url,
        title: title,
        description: description || title
      }),
      skype: "https://web.skype.com/share?" + st.qs({
        url: share_url,
        text: title
      }),
      sms: "sms:" + (is_ios ? '&' : '?') + "body=" + (encodeURIComponent(share_url)),
      snapchat: "https://snapchat.com/scan?" + st.qs({
        attachmentUrl: share_url,
        utm_source: 'sharethis'
      }),
      surfingbird: "http://surfingbird.ru/share?" + st.qs({
        url: share_url,
        description: description || title,
        title: title
      }),
      telegram: "https://t.me/share/url?" + st.qs({
        url: share_url,
        text: title,
        to: ''
      }),
      tencentqq: "https://sns.qzone.qq.com/cgi-bin/qzshare/cgi_qzshare_onekey?" + st.qs({
        url: share_url,
        title: title,
        summary: share_url,
        desc: description,
        pics: image
      }),
      threema: "threema://compose?" + st.qs({
        text: share_url,
        id: ''
      }),
      trello: "https://trello.com/add-card?" + st.qs({
        mode: 'popup',
        url: share_url,
        desc: description || title
      }),
      tumblr: "https://www.tumblr.com/share?" + st.qs({
        t: title,
        u: share_url,
        v: 3
      }),
      twitter: "https://twitter.com/intent/tweet?" + st.qs({
        text: title || description,
        url: share_url,
        via: username
      }),
      vk: "https://vk.com/share.php?" + st.qs({
        url: share_url
      }),
      viber: "viber://forward?" + st.qs({
        text: share_url,
        url: 'viber'
      }),
      weibo: "http://service.weibo.com/share/share.php?" + st.qs({
        title: title,
        url: share_url,
        pic: image
      }),
      whatsapp: (!st.mobile ? "https://web.whatsapp.com/send?" : "whatsapp://send?") + st.qs({
        text: share_url
      }),
      wordpress: "http://wordpress.com/wp-admin/press-this.php?" + st.qs({
        u: share_url,
        t: title,
        s: description || title,
        i: ''
      }),
      yahoomail: "http://compose.mail.yahoo.com/?" + st.qs({
        to: '',
        subject: title,
        body: share_url
      }),
      yummly: "https://www.yummly.com/urb/verify?" + st.qs({
        url: share_url,
        title: title,
        urbtype: 'bookmarklet',
        type: 'agg',
        vendor: 'sharethis',
        image: image
      }),
      xing: "https://www.xing.com/app/user?" + st.qs({
        op: 'share',
        title: title,
        url: share_url
      })
    };
    return st.open(redirects[network]);
  };

  st.follow = (function (_this) {
    return function (config) {
      var follow_url, network, url;
      if (config == null) {
        config = {};
      }
      follow_url = config.follow_url, network = config.network, url = config.url;
      if (url == null) {
        url = st.href;
      }
      st.log({
        destinations: network,
        event: 'follow',
        followUrl: follow_url,
        url: url
      });
      return window.open(follow_url, '_blank');
    };
  })(this);

  st.storage = {
    get: function (key) {
      if (st.hasLocalStorage) {
        try {
          return JSON.parse(localStorage.getItem(key));
        } catch (error1) {
        }
      }
      if (st.hasCookies) {
        return st.getCookie(key);
      }
      return st.get(key);
    },
    set: function (key, value) {
      if (st.hasLocalStorage) {
        return localStorage.setItem(key, JSON.stringify(value));
      }
      if (st.hasCookies) {
        return st.setCookie(key, value);
      }
      return st.set(key, value);
    }
  };

  st.svg = function (paths, size) {
    var d;
    if (size == null) {
      size = 40;
    }
    if (typeof paths === 'string') {
      paths = [paths];
    }
    return "<svg fill=\"#fff\" preserveAspectRatio=\"xMidYMid meet\" height=\"1em\" width=\"1em\" viewBox=\"0 0 " + size + " " + size + "\">\n  <g>\n    " + (((function () {
      var i, len, results;
      results = [];
      for (i = 0, len = paths.length; i < len; i++) {
        d = paths[i];
        results.push("<path d='" + d + "'></path>");
      }
      return results;
    })()).join('')) + "\n  </g>\n</svg>";
  };

  st.toggleClass = function ($el, name) {
    if (st.hasClass($el, name)) {
      return st.removeClass($el, name);
    } else {
      return st.addClass($el, name);
    }
  };

  st.filterInvalidNetworks = function (networks, valid) {
    var n;
    if (valid == null) {
      valid = st.networks;
    }
    return (function () {
      var i, len, results;
      results = [];
      for (i = 0, len = networks.length; i < len; i++) {
        n = networks[i];
        if (valid.indexOf(n) !== -1) {
          results.push(n);
        }
      }
      return results;
    })();
  };

  st.tcfapi_listener = (function () {
    var interval, start;
    start = Date.now();
    return interval = setInterval((function () {
      var e;
      if (window.__tcfapi) {
        try {
          window.__tcfapi("addEventListener", 2, function (data) {
            if ((data != null ? data.eventStatus : void 0) === "useractioncomplete") {
              st.gdpr_consent = data.tcString;
              st.gdpr_domain = data.isServiceSpecific ? document.location.hostname : ".sharethis.com";
              st.gdpr_method = "api";
              return st.log({
                event: "updated_consent",
                pview_had_consent: st.pview_had_consent
              });
            }
          });
        } catch (error1) {
          e = error1;
        }
        clearInterval(interval);
      }
      if (Date.now() - start > 10000) {
        return clearInterval(interval);
      }
    }), 1000);
  })();

  st.floc = function () {
    var error;
    try {
      if (document.interestCohort) {
        return document.interestCohort().then(function (cohort) {
          if (cohort) {
            return st.log({
              event: 'floc',
              floc: JSON.stringify(cohort)
            });
          }
        });
      }
    } catch (error1) {
      error = error1;
    }
  };


  /*
   * Add Listeners
   */

  st.addEventListener(document, "click", st.obl);

  st.addEventListener(document, "copy", st.copy);

}).call(this);

(function () {
  st = window.__sharethis__

  st.CustomColor = class CustomColor {
    constructor(r, g, b) {
      this.set(r, g, b);
    }

    toString() {
      return `rgb(${Math.round(this.r)}, ${Math.round(this.g)}, ${Math.round(this.b)})`;
    }

    set(r, g, b) {
      this.r = this.clamp(r);
      this.g = this.clamp(g);
      this.b = this.clamp(b);
    }

    hueRotate(angle = 0) {
      angle = angle / 180 * Math.PI;
      const sin = Math.sin(angle);
      const cos = Math.cos(angle);

      this.multiply([
        0.213 + cos * 0.787 - sin * 0.213,
        0.715 - cos * 0.715 - sin * 0.715,
        0.072 - cos * 0.072 + sin * 0.928,
        0.213 - cos * 0.213 + sin * 0.143,
        0.715 + cos * 0.285 + sin * 0.140,
        0.072 - cos * 0.072 - sin * 0.283,
        0.213 - cos * 0.213 - sin * 0.787,
        0.715 - cos * 0.715 + sin * 0.715,
        0.072 + cos * 0.928 + sin * 0.072,
      ]);
    }

    grayscale(value = 1) {
      this.multiply([
        0.2126 + 0.7874 * (1 - value),
        0.7152 - 0.7152 * (1 - value),
        0.0722 - 0.0722 * (1 - value),
        0.2126 - 0.2126 * (1 - value),
        0.7152 + 0.2848 * (1 - value),
        0.0722 - 0.0722 * (1 - value),
        0.2126 - 0.2126 * (1 - value),
        0.7152 - 0.7152 * (1 - value),
        0.0722 + 0.9278 * (1 - value),
      ]);
    }

    sepia(value = 1) {
      this.multiply([
        0.393 + 0.607 * (1 - value),
        0.769 - 0.769 * (1 - value),
        0.189 - 0.189 * (1 - value),
        0.349 - 0.349 * (1 - value),
        0.686 + 0.314 * (1 - value),
        0.168 - 0.168 * (1 - value),
        0.272 - 0.272 * (1 - value),
        0.534 - 0.534 * (1 - value),
        0.131 + 0.869 * (1 - value),
      ]);
    }

    saturate(value = 1) {
      this.multiply([
        0.213 + 0.787 * value,
        0.715 - 0.715 * value,
        0.072 - 0.072 * value,
        0.213 - 0.213 * value,
        0.715 + 0.285 * value,
        0.072 - 0.072 * value,
        0.213 - 0.213 * value,
        0.715 - 0.715 * value,
        0.072 + 0.928 * value,
      ]);
    }

    multiply(matrix) {
      const newR = this.clamp(this.r * matrix[0] + this.g * matrix[1] + this.b * matrix[2]);
      const newG = this.clamp(this.r * matrix[3] + this.g * matrix[4] + this.b * matrix[5]);
      const newB = this.clamp(this.r * matrix[6] + this.g * matrix[7] + this.b * matrix[8]);
      this.r = newR;
      this.g = newG;
      this.b = newB;
    }

    brightness(value = 1) {
      this.linear(value);
    }

    contrast(value = 1) {
      this.linear(value, -(0.5 * value) + 0.5);
    }

    linear(slope = 1, intercept = 0) {
      this.r = this.clamp(this.r * slope + intercept * 255);
      this.g = this.clamp(this.g * slope + intercept * 255);
      this.b = this.clamp(this.b * slope + intercept * 255);
    }

    invert(value = 1) {
      this.r = this.clamp((value + this.r / 255 * (1 - 2 * value)) * 255);
      this.g = this.clamp((value + this.g / 255 * (1 - 2 * value)) * 255);
      this.b = this.clamp((value + this.b / 255 * (1 - 2 * value)) * 255);
    }

    hsl() {
      // Code taken from https://stackoverflow.com/a/9493060/2688027, licensed under CC BY-SA.
      const r = this.r / 255;
      const g = this.g / 255;
      const b = this.b / 255;
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      let h, s, l = (max + min) / 2;

      if (max === min) {
        h = s = 0;
      } else {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
          case r:
            h = (g - b) / d + (g < b ? 6 : 0);
            break;

          case g:
            h = (b - r) / d + 2;
            break;

          case b:
            h = (r - g) / d + 4;
            break;
        }
        h /= 6;
      }

      return {
        h: h * 100,
        s: s * 100,
        l: l * 100,
      };
    }

    clamp(value) {
      if (value > 255) {
        value = 255;
      } else if (value < 0) {
        value = 0;
      }
      return value;
    }
  }

  st.Solver = class Solver {
    constructor(target, baseColor) {
      this.target = target;
      this.targetHSL = target.hsl();
      this.reusedColor = new st.CustomColor(0, 0, 0);
    }

    solve() {
      const result = this.solveNarrow(this.solveWide());
      return {
        values: result.values,
        loss: result.loss,
        filter: this.css(result.values),
      };
    }

    solveWide() {
      const A = 5;
      const c = 15;
      const a = [60, 180, 18000, 600, 1.2, 1.2];

      let best = {loss: Infinity};
      for (let i = 0; best.loss > 25 && i < 3; i++) {
        const initial = [50, 20, 3750, 50, 100, 100];
        const result = this.spsa(A, a, c, initial, 1000);
        if (result.loss < best.loss) {
          best = result;
        }
      }
      return best;
    }

    solveNarrow(wide) {
      const A = wide.loss;
      const c = 2;
      const A1 = A + 1;
      const a = [0.25 * A1, 0.25 * A1, A1, 0.25 * A1, 0.2 * A1, 0.2 * A1];
      return this.spsa(A, a, c, wide.values, 500);
    }

    spsa(A, a, c, values, iters) {
      const alpha = 1;
      const gamma = 0.16666666666666666;

      let best = null;
      let bestLoss = Infinity;
      const deltas = new Array(6);
      const highArgs = new Array(6);
      const lowArgs = new Array(6);

      for (let k = 0; k < iters; k++) {
        const ck = c / Math.pow(k + 1, gamma);
        for (let i = 0; i < 6; i++) {
          deltas[i] = Math.random() > 0.5 ? 1 : -1;
          highArgs[i] = values[i] + ck * deltas[i];
          lowArgs[i] = values[i] - ck * deltas[i];
        }

        const lossDiff = this.loss(highArgs) - this.loss(lowArgs);
        for (let i = 0; i < 6; i++) {
          const g = lossDiff / (2 * ck) * deltas[i];
          const ak = a[i] / Math.pow(A + k + 1, alpha);
          values[i] = fix(values[i] - ak * g, i);
        }

        const loss = this.loss(values);
        if (loss < bestLoss) {
          best = values.slice(0);
          bestLoss = loss;
        }
      }
      return {values: best, loss: bestLoss};

      function fix(value, idx) {
        let max = 100;
        if (idx === 2 /* saturate */) {
          max = 7500;
        } else if (idx === 4 /* brightness */ || idx === 5 /* contrast */) {
          max = 200;
        }

        if (idx === 3 /* hue-rotate */) {
          if (value > max) {
            value %= max;
          } else if (value < 0) {
            value = max + value % max;
          }
        } else if (value < 0) {
          value = 0;
        } else if (value > max) {
          value = max;
        }
        return value;
      }
    }

    loss(filters) {
      // Argument is array of percentages.
      const color = this.reusedColor;
      color.set(0, 0, 0);

      color.invert(filters[0] / 100);
      color.sepia(filters[1] / 100);
      color.saturate(filters[2] / 100);
      color.hueRotate(filters[3] * 3.6);
      color.brightness(filters[4] / 100);
      color.contrast(filters[5] / 100);

      const colorHSL = color.hsl();
      return (
        Math.abs(color.r - this.target.r) +
        Math.abs(color.g - this.target.g) +
        Math.abs(color.b - this.target.b) +
        Math.abs(colorHSL.h - this.targetHSL.h) +
        Math.abs(colorHSL.s - this.targetHSL.s) +
        Math.abs(colorHSL.l - this.targetHSL.l)
      );
    }

    css(filters) {
      function fmt(idx, multiplier = 1) {
        if (idx == 0) {
          return Math.round(100 - (filters[idx] * multiplier))
        }
        return Math.round(filters[idx] * multiplier);
      }

      return `filter: invert(${fmt(0)}%) sepia(${fmt(1)}%) saturate(${fmt(2)}%) hue-rotate(${fmt(3, 3.6)}deg) brightness(${fmt(4)}%) contrast(${fmt(5)}%);`;
    }
  }

})();

(function () {
  var st;

  st = window.__sharethis__;

  st.hexToRgb = function (hex) {
    var result, shorthandRegex;
    if (!hex) {
      return;
    }
    if (typeof hex !== 'string') {
      return 'Wrong type input';
    }
    shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
    hex = hex.replace(shorthandRegex, (function (_this) {
      return function (m, r, g, b) {
        return r + r + g + g + b + b;
      };
    })(this));
    result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (result) {
      return [parseInt(result[1], 16), parseInt(result[2], 16), parseInt(result[3], 16)];
    }
  };

  st.getFilter = function (rgb_hex) {
    var color, result, rgb, solver;
    rgb = st.hexToRgb(rgb_hex);
    if (!rgb) {
      return 'Invalid hex';
    }
    if (rgb.length !== 3) {
      return 'Invalid hex format!';
    }
    color = new st.CustomColor(rgb[0], rgb[1], rgb[2]);
    solver = new st.Solver(color);
    result = solver.solve();
    return result.filter.split(': ')[1];
  };

}).call(this);

(function (a, b) {
  window.__sharethis__.mobile = /(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(a) || /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(a.substr(0, 4))
})(navigator.userAgent || navigator.vendor || window.opera);

(function () {
  window.__sharethis__.is_ie = /(MSIE|Trident|Edge)/i.test(navigator.userAgent);
  window.__sharethis__.is_ie8 = /MSIE 8/i.test(navigator.userAgent);
})();

/**
 * none: https://goop.com/wellness/
 * anchor.fm: https://www.podcastinsights.com/podcast-embed-players/
 * consensu.org:
 * embed.ly: https://embed.ly/code?url=http%3A%2F%2Fgoogle.com
 * gfycat: https://developers.gfycat.com/iframe/#gfycat-iframe
 * giphy: https://giphy.com/posts/how-to-embed-giphy-gifs-on-your-website
 * imgur: https://help.imgur.com/hc/en-us/articles/211273743-Embed-Unit
 * instagram: https://www.bbc.com/news/uk-wales-51311320
 * megaphone: https://www.podcastinsights.com/podcast-embed-players/
 * reddit: https://redditblog.com/2017/06/14/why-publishers-should-use-reddit-embeds/
 * redditmedia: https://redditblog.com/2017/06/14/why-publishers-should-use-reddit-embeds/
 * soundcloud: https://en.support.wordpress.com/soundcloud-audio-player/
 * spotify: https://www.usmagazine.com/entertainment/news/kim-kardashian-north-asks-if-she-can-visit-prisons-with-me/
 * tiktok: https://jezebel.com/15-tiktoks-that-deserve-academy-awards-1838371668
 * twitch: https://www.dexerto.com/entertainment/top-10-most-viewed-twitch-clips-of-all-time-2-310900
 * twitter: https://time.com/4128887/kobe-bryant-retirement-celebrities-reaction/
 * vimeo: https://vimeo.zendesk.com/hc/en-us/articles/224969968-Embedding-videos-overview
 * youtube: https://electricbikereview.com/gocycle/gs/
 */

/**
 * anchor.fm
 * tags: iframe
 * format: anchor.fm/{content}/embed
 * suggestions: add requirement for iframe
 */

/**
 * facebook.com
 * tags: iframe
 * format: facebook.com/plugins/{plugin_type}
 * exclude: /plugins/like, /plugins/page, /plugins/comment, /plugins/group, /plugins/follow, /plugins/customerchat, /plugins/messenger_checkbox, /plugins/send_to_messenger
 * require: /plugins/post, /plugins/video, /plugins/share_button
 * even though rhombus collects plugins/share_button i'm not sold we should, doesn't seem to embed to any outside content
 * suggestions: add requirement for iframe and update exclude/require statements
 */

/**
 * gfycat.com
 * tags: iframe
 * format: gfycat.com/ifr
 * suggestions: add requirement for iframe
 */

/**
 * giphy.com
 * tags: iframe
 * format: giphy.com/embed
 * questions: what happens when we remove the requirement for /embed and introduce a requirement for iframe?
 * suggestions: add requirement for iframe
 */

/**
 * imgur.com
 * tags: iframe
 * format: imgur.com/{hash}/embed
 * suggestions: add requirement for iframe
 */

/**
 * instagram.com
 * tags: iframe, blockquote
 * format: www.instagram.com/p
 * questions: what happens when we remove the requirement for /p and introduce a requirement for iframe and blockquote?
 * suggestions: add requirement for either iframe or blockquote
 */

/**
 * megaphone.fm
 * tags: iframe
 * format: player.megaphone.fm
 * questions: what happens when we remove the requirement for player and introduce a requirement for iframe?
 * suggestions: add requirement for iframe
 */

/**
 * redditmedia.com
 * it's difficult to find any records with redditmedia.com embeds
 * we may want to remove the requirment for /r and also look for reddit.com
 * suggestions: add requirement for iframe, remove requirement for /r
 */

/**
 * soundcloud.com
 * tags: iframe
 * format: w.soundcloud.com/player
 * questions: whats happens when we remove the requirement for /player and introduce a requirement for iframe?
 * suggestions: add requirement for iframe
 */

/**
 * spotify.com
 * tags: iframe
 * format: open.spotify.com/{endpoint}
 * exlude: /follow
 * require: /embed
 * suggestions: add requirement for iframe and update exclude/require statements
 */

/**
 * tiktok.com
 * tags: iframe
 * format: tiktok.com/embed/
 * questions: what happens when we remove the requirement for /embed and introduce a requirement for iframe?
 * suggestions: add requirement for iframe
 */

/**
 * twitch.tv
 * tags: iframe
 * format: clips.twitch.tv/embed
 * questions: what happens when we remove the requirement for clips and introduce a requirement for iframe?
 * suggestions: add requirement for iframe
 */

/**
 * twitter.com
 * tags: div, blockquote
 * format: twitter.com/{user}/status
 * questions: this one is difficult because twitter doesn't use iframes (at least in the data we collected)
 * questions: it looks like for every embed we pull identical srcs from a div and blockquote
 * questions: we probably only need to pull just div
 * questions: what happens when we remove the /status requirement?
 * suggestions: add requirement for div
 */

/**
 * vimeo.com
 * tags: iframe
 * format: player.vimeo.com/video
 * questions: what happens when we remove the player requirement and introduce a requirement for iframe?
 * suggestions: add requirement for iframe
 */

/**
 * youtube.com
 * tags: iframe
 * format: youtube.com/embed
 * questions: what happens when we remove the requirement for /embed and introduce a requirement for iframe?
 * suggestions: add requirement for iframe
 */

// service list
var st = window.__sharethis__ || {};
st.getEmbeds = function (next) {

  var selectors = [
    '.embed-twitter',
    '.embedly-card',
    '.fb-post',
    '.fb-video',
    '.instagram-media',
    '.reddit',
    '.reddit-card',
    '.rm-shortcode',
    '.spotify',
    '.tumblr-embed',
    '.twitter-embed',
    '.twitter-follow',
    '.twitter-tweet',
    '.twitter-video',
    '.twitter-widget',
    'embed',
    'iframe',
    '[class^="PIN"]'
  ];

  var config = [
    {type: "audio", url: "anchor.fm"},
    {type: "audio", url: "open.spotify.com/embed"},
    {type: "audio", url: "player.megaphone.fm"},
    {type: "audio", url: "playlist.megaphone.fm"},
    {type: "audio", url: "w.soundcloud.com"},
    {type: "image", url: "gfycat.com"},
    {type: "image", url: "giphy.com/embed"},
    {type: "image", url: "imgur.com"},
    {type: "image", url: /(pinterest.com\/pin\/\d+\/)(?!.\S)/, span: true},
    {type: "post", url: "facebook.com/plugins/post"},
    {type: "post", url: "instagram.com/p", blockquote: true},
    {type: "post", url: "linkedin.com/embed"},
    {type: "post", url: "embed.tumblr.com/embed/post"},
    {type: "post", url: /twitter.com\/.*\/status\/[0-9]+$/, blockquote: true},
    {type: "video", url: /facebook.com\/.[^\/]*\/plugins\/video/},
    {type: "video", url: "facebook.com/plugins/video"},
    {type: "video", url: /tiktok.com\/.[^\/]*\/video/, blockquote: true},
    {type: "video", url: "player.vimeo.com"},
    {type: "video", url: "youtube.com/embed"},
    {type: "video", url: "clips.twitch.tv"},
    {type: "video", url: "player.twitch.tv"}
  ];

  var sources = [
    'cite',
    'data-click-to-open-target',
    'data-href',
    'data-instgrm-permalink',
    'data-lazy-src',
    'data-permalink',
    'data-pin-href',
    'data-src',
    'data-src-2x',
    'href',
    'src'
  ];

  // returns false if element is not an embed
  function getEmbedRule(tag, url) {
    // ensure the url has a proper prefix
    if (url.indexOf('http') != 0 && url.indexOf('//') != 0) {
      return false;
    }
    for (var i in config) {
      var rule = config[i];
      var match = url.match(rule.url);
      if (match && match.length) {
        if (tag == 'iframe' || rule[tag]) {
          return rule;
        }
        return false;
      }
    }
    return false;
  }

  // find elements
  var embeds = {};
  var embed_els = document.querySelectorAll(selectors.join(','));
  for (var i = 0; i < embed_els.length; i++) {
    var embed_el = embed_els[i];
    try {
      var container = embed_el.shadowRoot || embed_el.parentElement;
      // find a valid url
      for (var j = 0; j < sources.length; j++) {
        var source = sources[j];
        var source_els = container.querySelectorAll("[" + source + "]");
        for (var k = 0; k < source_els.length; k++) {
          var source_el = source_els[k];
          var tag = source_el.tagName.toLowerCase();
          if (tag == 'iframe' || tag == 'blockquote' || tag == 'span') {
            var url = source_el.getAttribute(source);
            var rule = getEmbedRule(tag, url);
            if (rule) {
              if (url[url.length - 1] == '/') {
                url = url.substring(0, url.length - 1);
              }
              embeds[url] = {el: source_el, type: rule.type};
            }
          }
        }
      }
    } catch (err) {
    }
  }

  // gather output
  var result = [];
  for (var url in embeds) {
    if (next) {
      next(embeds[url].el, embeds[url].type, url);
    }
    result.push(url);
  }

  return result;
}
st.embeds = st.getEmbeds();

(function () {
  window.__sharethis__.COLORS = {
    airbnb: '#FF5A5F',
    amazon: '#FFB300',
    bandcamp: '#1ca0c3',
    behance: '#135bf3',
    bitbucket: '#2584ff',
    blogger: '#ff8000',
    blm: '#000000',
    buffer: '#323B43',
    copy: '#14682B',
    delicious: '#205cc0',
    deviantart: '#21ce4e',
    diaspora: '#000000',
    discord: "#8c9eff",
    digg: '#262626',
    diigo: '#5285c4',
    douban: '#2E963D',
    dribbble: '#e44786',
    email: '#7d7d7d',
    evernote: '#5BA525',
    etsy: '#E67E22',
    facebook: '#4267B2',
    fark: '#6a6a9c',
    flickr: '#ff0084',
    flipboard: '#e12828',
    foursquare: '#0732A2',
    gab: '#1acf79',
    getpocket: '#ef4056',
    gitlab: '#ff492c',
    gmail: '#D44638',
    goodreads: '#382110',
    googlebookmarks: '#4285F4',
    googlemaps: '#4185f3',
    github: '#333333',
    hackernews: '#ff4000',
    houzz: '#4DBC15',
    instagram: '#bc2a8d',
    instapaper: '#000000',
    iorbix: '#364447',
    kakao: '#F9DD4A',
    kindleit: '#363C3D',
    kooapp: '#FACD00',
    line: '#00c300',
    linkedin: '#0077b5',
    livejournal: '#00b0ea',
    mailru: '#168de2',
    medium: '#333333',
    meetup: '#e61b3e',
    meneame: '#ff6400',
    messenger: '#448AFF',
    microsoftteams: '#515bc1',
    mix: '#ff8226',
    naver: '#07bc5e',
    nextdoor: '#8ed500',
    odnoklassniki: '#d7772d',
    outlook: '#3070CB',
    patreon: '#F96854',
    pinboard: '#1f36f2',
    pinterest: '#CB2027',
    plurk: '#FF574D',
    print: '#222222',
    qzone: '#F1C40F',
    quora: '#a62100',
    refind: '#4286f4',
    reddit: '#ff4500',
    renren: '#005baa',
    sharethis: '#95D03A',
    shares: '#0eb2b2',
    skype: '#00aff0',
    sms: '#ffbd00',
    snapchat: '#fffc00',
    slideshare: '#057eb0',
    soundcloud: '#ff8800',
    spotify: '#1ED760',
    stackoverflow: '#c66516',
    surfingbird: '#6dd3ff',
    telegram: '#0088cc',
    tencentqq: '#5790F7',
    threads: '#000000',
    threema: '#000000',
    trello: '#0D63DE',
    tiktok: '#4c4c4c',
    tripadvisor: '#1ABC9C',
    tumblr: '#32506d',
    twitch: '#6441A4',
    twitter: '#000000',
    vk: '#4c6c91',
    viber: '#645EA4',
    vimeo: '#29B6F6',
    wechat: '#4EC034',
    weibo: '#ff9933',
    whatsapp: '#25d366',
    wordpress: '#21759b',
    xing: '#1a7576',
    yelp: '#d32323',
    youtube: '#FF0000',
    yahoomail: '#720e9e',
    yummly: '#E16120',
    zillow: '#006aff',
    zomato: '#e23844'
  };

}).call(this);

(function () {
  window.__sharethis__.PRODUCTS = ['custom-share-buttons', 'ecommerce', 'email-list-builder', 'ga', 'gdpr-compliance-tool', 'gdpr-compliance-tool-v2', 'image-share-buttons', 'image-share-buttons-wp', 'inline-follow-buttons', 'inline-reaction-buttons', 'inline-share-buttons', 'inline-share-buttons-wp', 'powr-form-builder', 'powr-popup', 'powr-social-feed', 'privacy-policy-generator', 'privy-share-buttons', 'reviews', 'sop', 'sop-wordpress-plugin', 'sticky-share-buttons', 'sticky-share-buttons-wp', 'top-content', 'unknown', 'video-share-buttons', 'viral-notifications'];

}).call(this);

(function () {
  var st;

  st = window.__sharethis__;

  st.i18n = {
    'angry': {
      de: 'wütend',
      en: 'angry',
      es: 'me enoja',
      fr: 'grrr',
      it: 'grrr',
      ja: 'ひどいね',
      ko: '화나요',
      pt: 'ira',
      ru: 'bозмутительно',
      zh: '怒'
    },
    'Support BLM': {
      de: 'Steun BLM',
      en: 'Support BLM',
      es: 'Subtenu BLM',
      fr: 'Soutenir BLM',
      it: 'Supporta BLM',
      ja: 'BLMをサポート',
      ko: 'BLM 지원',
      pt: 'Suporte BLM',
      ru: 'Поддержка BLM',
      zh: '支持BLM',
      nl: 'Steun BLM',
      ar: 'تبرع لصالح BLM',
      bn: 'BLM কে সাপোর্ট করুন',
      hi: 'बीएलएम को सहयोग',
      tr: 'BLM yi Destekle',
      vi: 'Ủng hộ BLM'
    },
    'bookmark': {
      de: 'lesezeichen',
      en: 'mark',
      es: 'marcador',
      fr: 'signet',
      it: 'segnalibro',
      ja: 'しおり',
      ko: '서표',
      pt: 'marca páginas',
      ru: 'закладка',
      zh: '书签',
      nl: 'Markeer',
      ar: 'تثبيت',
      bn: 'মার্ক',
      hi: 'मार्क',
      tr: 'İşaretle',
      vi: 'Đánh dấu'
    },
    'email': {
      de: 'emailen',
      en: 'email',
      es: 'correo electrónico',
      fr: 'email',
      it: 'e-mail',
      ja: 'Eメール',
      ko: '이메일',
      pt: 'o email',
      ru: 'Эл. адрес',
      zh: '电子邮件',
      nl: 'E-mail',
      ar: 'إرسال',
      bn: 'ইমেল',
      hi: 'ईमेल',
      tr: 'E-posta',
      vi: 'Email'
    },
    'flip': {
      de: 'flip',
      en: 'flip',
      es: 'Flipear',
      fr: 'Ajouter',
      it: 'Flip',
      ja: 'フリップ',
      ko: '공유하기',
      pt: 'partilhar',
      ru: 'Флипнуть',
      zh: '翻转',
      nl: 'Flip',
      ar: 'تغيير',
      bn: 'ওল্টান',
      hi: 'फ़्लिप',
      tr: 'Döndür',
      vi: 'Lật'
    },
    'gmail': {
      de: 'emailen',
      en: 'email',
      es: 'correo electrónico',
      fr: 'email',
      it: 'e-mail',
      ja: 'Eメール',
      ko: '이메일',
      pt: 'o email',
      ru: 'Эл. адрес',
      zh: '电子邮件'
    },
    'like': {
      de: 'mögen',
      en: 'like',
      es: 'me gusta',
      fr: "j'aime",
      it: 'mi piace',
      ja: 'いいね！',
      ko: '좋아요',
      pt: 'gosto',
      ru: 'hравится',
      zh: '赞'
    },
    'lol': {
      de: 'lol',
      en: 'lol',
      es: 'me divierte',
      fr: 'haha',
      it: 'ahah',
      ja: 'うけるね',
      ko: '웃겨요',
      pt: 'riso',
      ru: 'xа-ха',
      zh: '笑趴'
    },
    'love': {
      de: 'lieben',
      en: 'love',
      es: 'me encanta',
      fr: "j’adore",
      it: 'love',
      ja: '超いいね！',
      ko: '최고예요',
      pt: 'adoro',
      ru: 'cупер',
      zh: '大爱'
    },
    'pin': {
      de: 'pin',
      en: 'pin',
      es: 'pin',
      fr: 'épingle',
      it: 'pin',
      ja: 'ピン',
      ko: '핀',
      pt: 'pin',
      ru: 'Пин',
      zh: '针',
      nl: 'Pin',
      ar: 'بنترست',
      bn: 'পিন',
      hi: 'पिन',
      tr: 'Pinle',
      vi: 'Ghim'
    },
    'print': {
      de: 'drucken',
      en: 'print',
      es: 'impresión',
      fr: 'mpression',
      it: 'stampa',
      ja: 'プリント',
      ko: '인쇄',
      pt: 'impressão',
      ru: 'Распечатать',
      zh: '打印',
      nl: 'Print',
      ar: 'طباعة',
      bn: 'প্রিন্ট করুন',
      hi: 'प्रिंट',
      tr: 'Yazdır',
      vi: 'In'
    },
    'sad': {
      de: 'traurig',
      en: 'sad',
      es: 'me entristece',
      fr: 'triste',
      it: 'sigh',
      ja: '悲しいね',
      ko: '슬퍼요',
      pt: 'tristeza',
      ru: 'cочувствую',
      zh: '心碎'
    },
    'send message': {
      zh: '发信息'
    },
    'share': {
      de: 'teilen',
      en: 'share',
      es: 'compartir',
      fr: 'partager',
      it: 'condividi',
      ja: 'シェアする',
      ko: '공유하기',
      pt: 'partilhar',
      ru: 'Поделиться',
      zh: '分享',
      nl: 'Deel',
      ar: 'مشاركة',
      bn: 'শেয়ার',
      hi: 'शेयर',
      tr: 'Paylaş',
      vi: 'Chia sẻ'
    },
    'shares': {
      de: 'teilen',
      en: 'shares',
      es: 'veces compartido',
      fr: 'partages',
      it: 'condivisioni',
      ja: 'シェア数',
      ko: '재생회',
      pt: 'partilhas',
      ru: 'Перепосты',
      zh: '次转发',
      nl: 'Deel',
      ar: 'مشاركة',
      bn: 'শেয়ার',
      hi: 'शेयर',
      tr: 'Paylaş',
      vi: 'Chia sẻ'
    },
    'snapchat': {
      de: 'schnappen',
      en: 'snap',
      es: 'quebrar',
      fr: 'se casser',
      it: 'affrettato',
      ja: 'スナップ',
      ko: '스냅',
      pt: 'foto',
      ru: 'щелчок',
      zh: '快照',
      nl: 'snap',
      ar: 'يفرقع، ينفجر',
      bn: 'аснастка',
      hi: 'चटकाना',
      tr: 'patlatmak',
      vi: 'búng tay'
    },
    'sticky-width': {
      de: 120,
      en: 120,
      es: 140,
      fr: 130,
      it: 140,
      ja: 160,
      ko: 120,
      pt: 130,
      ru: 160,
      zh: 120
    },
    'subjects': {
      'en': "I'd like to share a link with you",
      'es': "Me gustaría compartir este enlace contigo",
      'ru': "Я хотел бы поделиться с вами ссылкой",
      'zh': "我想和你分享一个信息"
    },
    'tweet': {
      de: 'tweeten',
      en: 'tweet',
      es: 'twittear',
      fr: 'tweeter',
      it: 'twittare',
      ja: 'ツイートする',
      ko: '트윗하기',
      pt: 'tweetar',
      ru: 'tвитнуть',
      zh: '发推',
      nl: 'Tweet',
      ar: 'تويتر',
      bn: 'টুইট',
      hi: 'ट्वीट',
      tr: 'Tweet',
      vi: 'Tweet'
    },
    'wow': {
      de: 'wow',
      en: 'wow',
      es: 'me asombra',
      fr: 'wouah',
      it: 'wow',
      ja: 'すごいね',
      ko: '멋져요',
      pt: 'surpresa',
      ru: 'yх ты!',
      zh: '哇'
    },
    'yahoomail': {
      de: 'emailen',
      en: 'email',
      es: 'correo electrónico',
      fr: 'email',
      it: 'e-mail',
      ja: 'Eメール',
      ko: '이메일',
      pt: 'o email',
      ru: 'Эл. адрес',
      zh: '电子邮件'
    }
  };

}).call(this);

(function () {
  var img, is_ie8;

  img = window.__sharethis__.img;

  is_ie8 = /MSIE 8.0/.test(navigator.userAgent);

  window.__sharethis__.cdn = 'https://platform-cdn.sharethis.com';

  window.__sharethis__.ICONS = {
    airbnb: img('airbnb.svg'),
    amazon: img('amazon.svg'),
    arrow_left: img('arrow_left.svg'),
    arrow_right: img('arrow_right.svg'),
    bandcamp: img('bandcamp.svg'),
    behance: img('behance.svg'),
    blogger: img('blogger.svg'),
    blm: img('blm.svg'),
    bitbucket: img('bitbucket.svg'),
    buffer: img('buffer.svg'),
    close: img('close.svg'),
    copy: img('copy.svg'),
    delicious: img('delicious.svg'),
    deviantart: img('deviantart.svg'),
    diaspora: img('diaspora.svg'),
    digg: img('digg.svg'),
    diigo: img('diigo.svg'),
    discord: img('discord.svg'),
    douban: img('douban.svg'),
    dribbble: img('dribbble.svg'),
    email: img('email.svg'),
    evernote: img('evernote.svg'),
    etsy: img('etsy.svg'),
    facebook: img('facebook.svg'),
    fark: img('fark.svg'),
    flickr: img('flickr.svg'),
    flipboard: img('flipboard.svg'),
    gab: img('gab.svg'),
    getpocket: img('pocket.svg'),
    github: img('github.svg'),
    gitlab: img('gitlab.svg'),
    gmail: img('gmail.svg'),
    googlebookmarks: img('googlebookmarks.svg'),
    googlemaps: img('googlemaps.svg'),
    hackernews: img('hackernews.svg'),
    houzz: img('houzz.svg'),
    instagram: img('instagram.svg'),
    instapaper: img('instapaper.svg'),
    iorbix: img('iorbix.svg'),
    kakao: img('kakao.svg'),
    kindleit: img('kindleit.svg'),
    kooapp: img('kooapp.svg'),
    line: img('line.svg'),
    linkedin: img('linkedin.svg'),
    livejournal: img('livejournal.svg'),
    mailru: img('mailru.svg'),
    medium: img('medium.svg'),
    meneame: img('meneame.svg'),
    messenger: img('messenger.svg'),
    meetup: img('meetup.svg'),
    microsoftteams: img('microsoftteams.svg'),
    mix: img('mix.svg'),
    naver: img('naver.svg'),
    nextdoor: img('nextdoor.svg'),
    odnoklassniki: img('odnoklassniki.svg'),
    outlook: img('outlook.svg'),
    patreon: img('patreon.svg'),
    pinboard: img('pinboard.svg'),
    pinterest: img('pinterest.svg'),
    plurk: img('plurk.svg'),
    print: img('print.svg'),
    quora: img('quora.svg'),
    qzone: img('qzone.svg'),
    reddit: img('reddit.svg'),
    refind: img('refind.svg'),
    renren: img('renren.svg'),
    sharethis: img('sharethis.svg'),
    skype: img('skype.svg'),
    slideshare: img('slideshare.svg'),
    sms: img('sms.svg'),
    snapchat: img('snapchat.svg'),
    soundcloud: img('soundcloud.svg'),
    spotify: img('spotify.svg'),
    stackoverflow: img('stackoverflow.svg'),
    surfingbird: img('surfingbird.svg'),
    telegram: img('telegram.svg'),
    tencentqq: img('tencentqq.svg'),
    threads: img('threads.svg'),
    threema: img('threema.svg'),
    trello: img('trello.svg'),
    tiktok: img('tiktok.svg'),
    tripadvisor: img('tripadvisor.svg'),
    tumblr: img('tumblr.svg'),
    twitch: img('twitch.svg'),
    twitter: img('twitter.svg'),
    vk: img('vk.svg'),
    viber: img('viber.svg'),
    vimeo: img('vimeo.svg'),
    wechat: img('wechat.svg'),
    weibo: img('weibo.svg'),
    whatsapp: img('whatsapp.svg'),
    wordpress: img('wordpress.svg'),
    xing: img('xing.svg'),
    yahoomail: img('yahoomail.svg'),
    yelp: img('yelp.svg'),
    youtube: img('youtube.svg'),
    yummly: img('yummly.svg'),
    zillow: img('zillow.svg'),
    zomato: img('zomato.svg')
  };

  window.__sharethis__.ICONS_WHITE = {
    airbnb: img('airbnb-white.svg'),
    amazon: img('amazon-white.svg'),
    bandcamp: img('bandcamp-white.svg'),
    behance: img('behance-white.svg'),
    blogger: img('blogger-white.svg'),
    blm: img('blm-white.svg'),
    bitbucket: img('bitbucket-white.svg'),
    buffer: img('buffer-white.svg'),
    copy: img('copy-white.svg'),
    delicious: img('delicious-white.svg'),
    deviantart: img('deviantart-white.svg'),
    diaspora: img('diaspora-white.svg'),
    digg: img('digg-white.svg'),
    diigo: img('diigo-white.svg'),
    discord: img('discord-white.svg'),
    douban: img('douban-white.svg'),
    dribbble: img('dribbble-white.svg'),
    email: img('email-white.svg'),
    etsy: img('etsy-white.svg'),
    evernote: img('evernote-white.svg'),
    facebook: img('facebook-white.svg'),
    fark: img('fark-white.svg'),
    flickr: img('flickr-white.svg'),
    flipboard: img('flipboard-white.svg'),
    gab: img('gab-white.svg'),
    getpocket: img('pocket-white.svg'),
    github: img('github-white.svg'),
    gitlab: img('gitlab-white.svg'),
    gmail: img('gmail-white.svg'),
    googlebookmarks: img('googlebookmarks-white.svg'),
    googlemaps: img('googlemaps-white.svg'),
    hackernews: img('hackernews-white.svg'),
    houzz: img('houzz-white.svg'),
    instagram: img('instagram-white.svg'),
    instapaper: img('instapaper-white.svg'),
    iorbix: img('iorbix-white.svg'),
    kakao: img('kakao-white.svg'),
    kindleit: img('kindleit-white.svg'),
    kooapp: img('kooapp-white.svg'),
    line: img('line-white.svg'),
    linkedin: img('linkedin-white.svg'),
    livejournal: img('livejournal-white.svg'),
    mailru: img('mailru-white.svg'),
    medium: img('medium-white.svg'),
    meetup: img('meetup-white.svg'),
    meneame: img('meneame-white.svg'),
    messenger: img('messenger-white.svg'),
    microsoftteams: img('microsoftteams-white.svg'),
    mix: img('mix-white.svg'),
    naver: img('naver-white.svg'),
    nextdoor: img('nextdoor-white.svg'),
    odnoklassniki: img('odnoklassniki-white.svg'),
    outlook: img('outlook-white.svg'),
    patreon: img('patreon-white.svg'),
    pinboard: img('pinboard-white.svg'),
    pinterest: img('pinterest-white.svg'),
    plurk: img('plurk-white.svg'),
    print: img('print-white.svg'),
    quora: img('quora-white.svg'),
    qzone: img('qzone-white.svg'),
    reddit: img('reddit-white.svg'),
    refind: img('refind-white.svg'),
    renren: img('renren-white.svg'),
    sharethis: img('sharethis-white.svg'),
    skype: img('skype-white.svg'),
    slideshare: img('slideshare-white.svg'),
    sms: img('sms-white.svg'),
    snapchat: img('snapchat-white.svg'),
    soundcloud: img('soundcloud-white.svg'),
    spotify: img('spotify-white.svg'),
    stackoverflow: img('stackoverflow-white.svg'),
    surfingbird: img('surfingbird-white.svg'),
    telegram: img('telegram-white.svg'),
    telegram: img('telegram-white.svg'),
    tencentqq: img('tencentqq-white.svg'),
    threads: img('threads-white.svg'),
    threema: img('threema-white.svg'),
    trello: img('trello-white.svg'),
    tiktok: img('tiktok-white.svg'),
    tripadvisor: img('tripadvisor-white.svg'),
    tumblr: img('tumblr-white.svg'),
    twitch: img('twitch-white.svg'),
    twitter: img('twitter-white.svg'),
    vk: img('vk-white.svg'),
    viber: img('viber-white.svg'),
    vimeo: img('vimeo-white.svg'),
    wechat: img('wechat-white.svg'),
    weibo: img('weibo-white.svg'),
    whatsapp: img('whatsapp-white.svg'),
    wordpress: img('wordpress-white.svg'),
    xing: img('xing-white.svg'),
    yahoomail: img('yahoomail-white.svg'),
    ycombinator: img('ycombinator-white.svg'),
    yelp: img('yelp-white.svg'),
    youtube: img('youtube-white.svg'),
    yummly: img('yummly-white.svg'),
    zillow: img('zillow-white.svg'),
    zomato: img('zomato-white.svg')
  };

  if (is_ie8) {
    window.__sharethis__.ICONS = {
      arrow_left: img('left-arrow.png'),
      arrow_right: img('right-arrow.png'),
      blogger: img('blogger.png'),
      delicious: img('delicious.png'),
      digg: img('digg.png'),
      email: img('email.png'),
      facebook: img('facebook.png'),
      flipboard: img('flipboard.png'),
      linkedin: img('linkedin.png'),
      livejournal: img('livejournal.png'),
      mailru: img('mailru.png'),
      meneame: img('mename.png'),
      odnoklassniki: img('odnoklassniki.png'),
      pinterest: img('pinterest.png'),
      print: img('print.png'),
      reddit: img('reddit.png'),
      sharethis: img('sharethis.png'),
      sms: img('sms.png'),
      tumblr: img('tumblr.png'),
      twitter: img('twitter.png'),
      vk: img('vk.png'),
      weibo: img('weibo.png'),
      whatsapp: img('whatsapp.png'),
      xing: img('xing.png'),
      wechat: img('wechat.png')
    };
  }

}).call(this);

(function () {
  var st;

  st = window.__sharethis__;

  st.networks = ['airbnb', 'amazon', 'blogger', 'blm', 'buffer', 'copy', 'diaspora', 'diigo', 'digg', 'discord', 'douban', 'email', 'evernote', 'etsy', 'facebook', 'fark', 'flipboard', 'foursquare', 'gab', 'getpocket', 'github', 'gmail', 'googlebookmarks', 'hackernews', 'houzz', 'instapaper', 'iorbix', 'kakao', 'kindleit', 'kooapp', 'line', 'linkedin', 'livejournal', 'mailru', 'meneame', 'messenger', 'microsoftteams', 'naver', 'nextdoor', 'odnoklassniki', 'outlook', 'pinboard', 'pinterest', 'plurk', 'print', 'qzone', 'reddit', 'refind', 'renren', 'sharethis', 'skype', 'sms', 'snapchat', 'surfingbird', 'telegram', 'tencentqq', 'threads', 'threema', 'tiktok', 'trello', 'tripadvisor', 'tumblr', 'twitter', 'vk', 'viber', 'vimeo', 'wechat', 'weibo', 'whatsapp', 'wordpress', 'xing', 'yahoomail', 'yummly', 'zillow'];

  st.shareNetworks = ['blm', 'blogger', 'buffer', 'copy', 'diaspora', 'digg', 'diigo', 'douban', 'email', 'evernote', 'facebook', 'fark', 'flipboard', 'gab', 'getpocket', 'gmail', 'googlebookmarks', 'hackernews', 'houzz', 'instapaper', 'iorbix', 'kakao', 'kindleit', 'kooapp', 'line', 'linkedin', 'livejournal', 'mailru', 'meneame', 'messenger', 'microsoftteams', 'naver', 'nextdoor', 'odnoklassniki', 'outlook', 'pinboard', 'pinterest', 'plurk', 'print', 'qzone', 'reddit', 'refind', 'renren', 'sharethis', 'skype', 'sms', 'surfingbird', 'telegram', 'tencentqq', 'threema', 'trello', 'tumblr', 'twitter', 'vk', 'viber', 'wechat', 'weibo', 'whatsapp', 'wordpress', 'xing', 'yahoomail', 'yummly'];

  st.followNetworks = ['airbnb', 'amazon', 'bandcamp', 'behance', 'bitbucket', 'blogger', 'deviantart', 'digg', 'discord', 'dribbble', 'etsy', 'facebook', 'flickr', 'flipboard', 'foursquare', 'github', 'gitlab', 'goodreads', 'googlemaps', 'houzz', 'instagram', 'linkedin', 'medium', 'meetup', 'messenger', 'mix', 'odnoklassniki', 'patreon', 'pinterest', 'quora', 'reddit', 'shares', 'skype', 'slideshare', 'snapchat', 'soundcloud', 'spotify', 'stackoverflow', 'telegram', 'threads', 'tiktok', 'trello', 'tripadvisor', 'tumblr', 'twitch', 'twitter', 'vimeo', 'vk', 'wechat', 'weibo', 'whatsapp', 'xing', 'yelp', 'youtube', 'zillow', 'zomato'];

}).call(this);

(function () {
  var st;

  st = window.__sharethis__;

  st.loader['share-all'] = function (config) {
    var $backdrop, $button, $buttons, $close, $el, common_css, count_url, css, description, html, i, id, image, j, len,
      len1, logo_link, message, network, network_css, ref, ref1, share_url, src, title, url, username;
    if (config == null) {
      config = {};
    }
    count_url = config.count_url, share_url = config.share_url, url = config.url, description = config.description, image = config.image, message = config.message, network = config.network, title = config.title, username = config.username;
    ref = st.newElement(), $el = ref.$el, id = ref.id;
    st.addClass($el, 'st-hidden');
    common_css = "body.st-body-no-scroll {\n  bottom: 0;\n  left: 0;\n  overflow: hidden;\n  position: fixed;\n  right: 0;\n  top: 0;\n}\n#" + id + " {\n  " + st.FONT_FAMILY + "\n  " + (st.TRANSITION()) + "\n  height: 100%;\n  left: 0;\n  opacity: 1;\n  position: fixed;\n  top: 0;\n  width: 100%;\n  z-index: 99999;\n}\n#" + id + ".st-hidden {\n  opacity: 0;\n  top: 100%;\n}\n#" + id + " .st-backdrop {\n  background: rgba(0, 0, 0, 0.8);\n  bottom: 0;\n  left: 0;\n  position: absolute;\n  right: 0;\n  top: 0;\n  z-index: 10;\n}\n#" + id + " .st-btns {\n  bottom: 56px;\n  left: 0;\n  margin: 100px auto 0;\n  max-width: 90%;\n  position: absolute;\n  right: 0;\n  text-align: center;\n  top: 10px;\n  z-index: 20;\n  overflow-y: auto;\n}\n#" + id + " .st-logo {\n  background: #4c4c4c;\n  bottom: 0;\n  cursor: pointer;\n  padding: 20px;\n  position: absolute;\n  text-align: center;\n  width: 100%;\n  z-index: 30;\n}\n#" + id + " .st-close {\n  " + (st.BORDER_RADIUS(28)) + "\n  " + st.BORDER_BOX + "\n  background: #999;\n  bottom: 28px;\n  color: #fff;\n  cursor: pointer;\n  font-size: 36px;\n  height: 56px;\n  line-height: 28px;\n  padding: 10px;\n  position: absolute;\n  right: 14px;\n  width: 56px;\n  z-index: 40;\n}\n#" + id + " .st-disclaimer {\n  bottom: 72px;\n  color: white;\n  font-size: 12px;\n  left: 50%;\n  position: absolute;\n  transform: translate(-50%, 0);\n  z-index: 30;\n}\n#" + id + " .st-close > img {\n  height: 40px;\n  width: 40px;\n}\n#" + id + " .st-btn {\n  " + (st.BORDER_RADIUS(4)) + "\n  " + st.BORDER_BOX + "\n  " + (st.TRANSITION()) + "\n  color: white;\n  cursor: pointer;\n  display: inline-block;\n  font-size: 12px;\n  font-weight: 400;\n  height: 48px;\n  line-height: 30px;\n  margin: 4px;\n  opacity: 1;\n  overflow: hidden;\n  padding: 8px 12px;\n  position: relative;\n  text-align: left;\n  top: 0;\n  vertical-align: top;\n  width: 148px;\n}\n#" + id + " .st-btn::before {\n  " + (st.BORDER_RADIUS(4)) + "\n  " + (st.TRANSITION()) + "\n  background: #fff;\n  content: '';\n  height: 100%;\n  left: 0;\n  opacity: 0;\n  position: absolute;\n  top: 0;\n  width: 100%;\n}\n#" + id + " .st-btn:hover::before {\n  opacity: .2;\n}\n#" + id + " .st-btn > svg {\n  display: inline-block;\n  height: 20px;\n  margin-top: 6px;\n  vertical-align: top;\n  width: 20px;\n}\n#" + id + " .st-btn > img {\n  display: inline-block;\n  height: 20px;\n  margin-top: 6px;\n  vertical-align: top;\n  width: 20px;\n}\n#" + id + " .st-btn > span {\n  display: inline-block;\n  letter-spacing: 0.5px;\n  text-align: center;\n  vertical-align: top;\n  width: 96px;\n}\n@media(max-width: 1200px) {\n  #" + id + " .st-btns {\n    margin-top: 50px;\n  }\n}\n@media(max-width: 800px) {\n  #" + id + " .st-btns {\n    margin: 0 auto;\n    max-width: 100%;\n    padding: 32px 10px 50px;\n  }\n  #" + id + " .st-btn {\n    width: 130px;\n  }\n  #" + id + " .st-btn > span {\n    width: 74px;\n  }\n  #" + id + " .st-disclaimer {\n    background: #000;\n    bottom: 44px;\n    font-size: 10px;\n    padding: 8px;\n    text-align: center;\n    width: 100%\n  }\n}";
    network_css = ((function () {
      var i, len, ref1, results;
      ref1 = st.shareNetworks;
      results = [];
      for (i = 0, len = ref1.length; i < len; i++) {
        network = ref1[i];
        results.push("#" + id + " .st-btn[data-network='" + network + "'] {\n  background-color: " + st.COLORS[network] + ";\n}");
      }
      return results;
    })()).join('\n');
    css = common_css;
    css += network_css;
    st.css(css);
    html = "<div class='st-backdrop'></div>";
    html += "<div class='st-btns'>";
    ref1 = st.shareNetworks;
    for (i = 0, len = ref1.length; i < len; i++) {
      network = ref1[i];
      if (network === 'sharethis') {
        continue;
      }
      if (!st.mobile && (network === 'sms')) {
        continue;
      }
      html += "<div class='st-btn' data-network='" + network + "'>\n  " + st.ICONS[network] + "\n  <span>" + network + "</span>\n</div>";
    }
    html += "</div>";
    src = 'https://platform-cdn.sharethis.com/img/share-this-logo%402x.png';
    logo_link = "https://sharethis.com/platform/share-buttons?" + st.qs({
      utm_source: "share-buttons",
      utm_medium: "referral",
      utm_campaign: "sharethis-button-referral"
    });
    html += "<div class=\"st-logo\">\n  <a href=\"" + logo_link + "\" target=\"_blank\">\n    <img height=\"16\" width=\"96\" src=\"" + src + "\">\n  </a>\n</div>";
    html += "<div class=\"st-close\">\n  " + st.ICONS['close'] + "\n</div>";
    html += "<div class=\"st-disclaimer\">\n  Third-party platform trademarks and logos appearing here are owned by the\n  respective third parties, link to those referenced platforms, and are not\n  affiliated with ShareThis.\n</div>";
    $el.innerHTML = html;
    $backdrop = $el.querySelector('.st-backdrop');
    $buttons = $el.querySelectorAll('.st-btn');
    $close = $el.querySelector('.st-close');
    st.addEventListener($backdrop, 'click', function () {
      return st.close($el);
    });
    st.addEventListener($close, 'click', function () {
      return st.close($el);
    });
    st.addEventListener(document, 'keydown', function (e) {
      if (st.isEsc(e)) {
        return st.close($el);
      }
    });
    for (j = 0, len1 = $buttons.length; j < len1; j++) {
      $button = $buttons[j];
      st.addEventListener($button, 'click', function () {
        st.close($el);
        return st.share({
          description: description,
          image: image,
          network: this.getAttribute('data-network'),
          share_url: share_url,
          title: title,
          url: url,
          username: username
        });
      });
    }
    return setTimeout((function () {
      st.removeClass($el, 'st-hidden');
      return st.addClass(document.body, 'st-body-no-scroll');
    }), 10);
  };

}).call(this);

(function () {
  var st;

  st = window.__sharethis__;

  st.loader['share-wechat-mobile'] = function (config) {
    var $backdrop, $close, $copy, $el, $form_input, $open, html, id, mobile_css, ref, src, url;
    if (config == null) {
      config = {};
    }
    url = config.url;
    ref = st.newElement(), $el = ref.$el, id = ref.id;
    st.addClass($el, 'st-hidden');
    mobile_css = "body.st-body-no-scroll {\n  bottom: 0;\n  left: 0;\n  overflow: hidden;\n  position: fixed;\n  right: 0;\n  top: 0;\n}\n#" + id + " {\n  " + (st.TRANSITION()) + "\n  " + st.FONT_FAMILY + "\n  bottom: 0;\n  left: 0;\n  opacity: 1;\n  overflow-y: auto;\n  padding-bottom: 100px;\n  position: fixed;\n  right: 0;\n  text-align: center;\n  top: 0;\n  width: 100%;\n  z-index: 99999;\n}\n\n#" + id + ".st-hidden {\n  opacity: 0;\n  top: 100%;\n}\n#" + id + " .st-backdrop {\n  background: rgba(0, 0, 0, 0.8);\n  bottom: 0;\n  left: 0;\n  position: fixed;\n  right: 0;\n  top: 0;\n  z-index: 10;\n}\n#" + id + " .st-wechat {\n  margin-top: 120px;\n  height: 64px;\n  width: 220px;\n  display: inline-block;\n  position: relative;\n  z-index: 10;\n}\n#" + id + " .st-form {\n  margin: 20px auto;\n  max-width: 80%;\n  position: relative;\n  width: 320px;\n  z-index: 20;\n}\n#" + id + " .st-form > input {\n  " + st.BORDER_BOX + "\n  " + (st.BORDER_RADIUS(4)) + "\n  background-color: #fff;\n  border: 0;\n  color: #333;\n  display: block;\n  font-size: 16px;\n  height: 48px;\n  margin-bottom: 15px;\n  padding: 12px;\n  width: 100%;\n}\n#" + id + " .st-form > textarea {\n  " + st.BORDER_BOX + "\n  " + (st.BORDER_RADIUS(4)) + "\n  background-color: #fff;\n  border: 0;\n  color: #333;\n  display: block;\n  font-size: 16px;\n  height: 96px;\n  margin-bottom: 15px;\n  padding: 12px;\n  width: 100%;\n}\n#" + id + " .st-copy {\n  " + (st.BORDER_RADIUS(2)) + "\n  background: #4EC034;\n  color: #fff;\n  cursor: pointer;\n  display: inline-block;\n  height: 36px;\n  letter-spacing: .5px;\n  line-height: 36px;\n  margin: 15px auto 0 auto;\n  padding: 0 10px;\n  position: relative;\n  text-align: center;\n  min-width: 120px;\n  z-index: 20;\n}\n#" + id + " .st-open {\n  " + (st.BORDER_RADIUS(2)) + "\n  background: #4EC034;\n  color: #fff;\n  cursor: pointer;\n  display: inline-block;\n  height: 36px;\n  letter-spacing: .5px;\n  line-height: 36px;\n  margin: 15px auto 0 auto;\n  padding: 0 10px;\n  position: relative;\n  text-align: center;\n  min-width: 120px;\n  z-index: 20;\n}\n#" + id + " .st-logo {\n  background: #4c4c4c;\n  bottom: 0;\n  padding: 20px;\n  position: fixed;\n  text-align: center;\n  width: 100%;\n  z-index: 30;\n}\n#" + id + " .st-close {\n  " + (st.BORDER_RADIUS(28)) + "\n  " + st.BORDER_BOX + "\n  background: #999;\n  bottom: 28px;\n  color: #fff;\n  cursor: pointer;\n  font-size: 36px;\n  height: 56px;\n  line-height: 28px;\n  padding: 10px;\n  position: fixed;\n  right: 14px;\n  width: 56px;\n  z-index: 40;\n}";
    st.css(mobile_css);
    html = "<div class='st-backdrop'></div>";
    html += "<div class='st-wechat'>" + st.ICONS['wechatIcon'] + "</div>";
    html += "<div class='st-form'>\n  <input class=\"st-url\" type=\"text\" value=\"\" />\n</div>";
    html += "<div class=\"st-copy\">Copy URL</div>\n<div class=\"st-open\" style=\"display: none\">Open WeChat</div>";
    src = 'https://platform-cdn.sharethis.com/img/share-this-logo%402x.png';
    html += "<div class=\"st-logo\">\n  <img height=\"16\" width=\"96\" src=\"" + src + "\">\n</div>";
    html += "<div class=\"st-close\">\n  " + st.ICONS['close'] + "\n</div>";
    $el.innerHTML = html;
    $form_input = $el.querySelector('.st-form > input');
    $backdrop = $el.querySelector('.st-backdrop');
    $close = $el.querySelector('.st-close');
    $copy = $el.querySelector('.st-copy');
    $open = $el.querySelector('.st-open');
    $form_input.value = url;
    st.addEventListener($backdrop, 'click', function () {
      return st.close($el);
    });
    st.addEventListener($close, 'click', function () {
      return st.close($el);
    });
    st.addEventListener($copy, 'click', function () {
      var succeed;
      $form_input.setSelectionRange(0, $form_input.value.length);
      succeed = document.execCommand('copy');
      if (succeed) {
        $copy.innerText = 'Copied!';
        $copy.style.background = '#f9a825';
        return $open.style.display = 'inline-block';
      }
    });
    st.addEventListener($open, 'click', function () {
      var onError;
      onError = function (err) {
        $open.innerText = err;
        $open.style.background = '#c62828';
        if (st.__share_email_timeout) {
          clearTimeout(st.__share_email_timeout);
        }
        return st.__share_email_timeout = setTimeout((function () {
          $open.innerText = 'Open';
          return $open.style.background = '#00c853';
        }), 2000);
      };
      $open.innerText = 'Opening...';
      $open.style.background = '#f9a825';
      url = 'weixin://';
      return st.open(url);
    });
    st.addEventListener(document, 'keydown', function (e) {
      if (st.isEsc(e)) {
        return st.close($el);
      }
    });
    return setTimeout((function () {
      st.removeClass($el, 'st-hidden');
      return st.addClass(document.body, 'st-body-no-scroll');
    }), 10);
  };

}).call(this);

(function () {
  var st;

  st = window.__sharethis__;

  st.REACTIONS = {
    slight_smile: {
      icon: "<circle cx=\"32\" cy=\"32\" r=\"30\" fill=\"#ffdd67\"/><g fill=\"#664e27\"><circle cx=\"20.5\" cy=\"26.6\" r=\"5\"/><circle cx=\"43.5\" cy=\"26.6\" r=\"5\"/><path d=\"m44.6 40.3c-8.1 5.7-17.1 5.6-25.2 0-1-.7-1.8.5-1.2 1.6 2.5 4 7.4 7.7 13.8 7.7s11.3-3.6 13.8-7.7c.6-1.1-.2-2.3-1.2-1.6\"/></g>",
      label: 'like'
    },
    heart_eyes: {
      icon: "<path d=\"M62,32c0,16.6-13.4,30-30,30C15.4,62,2,48.6,2,32C2,15.4,15.4,2,32,2C48.6,2,62,15.4,62,32z\" fill=\"#ffdd67\"/><g fill=\"#f46767\"><path d=\"m61.8 13.2c-.5-2.7-2-4.9-4.5-5.6-2.7-.7-5.1.3-7.4 2.7-1.3-3.6-3.3-6.3-6.5-7.7-3.2-1.4-6.4-.4-8.4 2.1-2.1 2.6-2.9 6.7-.7 12 2.1 5 11.4 15 11.7 15.3.4-.2 10.8-6.7 13.3-9.9 2.5-3.1 3-6.2 2.5-8.9\"/><path d=\"m29 4.7c-2-2.5-5.2-3.5-8.4-2.1-3.2 1.4-5.2 4.1-6.5 7.7-2.4-2.3-4.8-3.4-7.5-2.6-2.4.7-4 2.9-4.5 5.6-.5 2.6.1 5.8 2.5 8.9 2.6 3.1 13 9.6 13.4 9.8.3-.3 9.6-10.3 11.7-15.3 2.2-5.3 1.4-9.3-.7-12\"/></g><path d=\"m49 38.1c0-.8-.5-1.8-1.8-2.1-3.5-.7-8.6-1.3-15.2-1.3-6.6 0-11.7.7-15.2 1.3-1.4.3-1.8 1.3-1.8 2.1 0 7.3 5.6 14.6 17 14.6 11.4-.1 17-7.4 17-14.6\" fill=\"#664e27\"/><path d=\"m44.7 38.3c-2.2-.4-6.8-1-12.7-1-5.9 0-10.5.6-12.7 1-1.3.2-1.4.7-1.3 1.5.1.4.1 1 .3 1.6.1.6.3.9 1.3.8 1.9-.2 23-.2 24.9 0 1 .1 1.1-.2 1.3-.8.1-.6.2-1.1.3-1.6 0-.8-.1-1.3-1.4-1.5\" fill=\"#fff\"/>",
      label: 'love'
    },
    laughing: {
      icon: "<circle cx=\"32\" cy=\"32\" r=\"30\" fill=\"#ffdd67\"/><g fill=\"#664e27\"><path d=\"m51.7 19.4c.6.3.3 1-.2 1.1-2.7.4-5.5.9-8.3 2.4 4 .7 7.2 2.7 9 4.8.4.5-.1 1.1-.5 1-4.8-1.7-9.7-2.7-15.8-2-.5 0-.9-.2-.8-.7 1.6-7.3 10.9-10 16.6-6.6\"/><path d=\"m12.3 19.4c-.6.3-.3 1 .2 1.1 2.7.4 5.5.9 8.3 2.4-4 .7-7.2 2.7-9 4.8-.4.5.1 1.1.5 1 4.8-1.7 9.7-2.7 15.8-2 .5 0 .9-.2.8-.7-1.6-7.3-10.9-10-16.6-6.6\"/><path d=\"m49.7 34.4c-.4-.5-1.1-.4-1.9-.4-15.8 0-15.8 0-31.6 0-.8 0-1.5-.1-1.9.4-3.9 5 .7 19.6 17.7 19.6 17 0 21.6-14.6 17.7-19.6\"/></g><path d=\"m33.8 41.7c-.6 0-1.5.5-1.1 2 .2.7 1.2 1.6 1.2 2.8 0 2.4-3.8 2.4-3.8 0 0-1.2 1-2 1.2-2.8.3-1.4-.6-2-1.1-2-1.6 0-4.1 1.7-4.1 4.6 0 3.2 2.7 5.8 6 5.8s6-2.6 6-5.8c-.1-2.8-2.7-4.5-4.3-4.6\" fill=\"#4c3526\"/><path d=\"m24.3 50.7c2.2 1 4.8 1.5 7.7 1.5s5.5-.6 7.7-1.5c-2.1-1.1-4.7-1.7-7.7-1.7s-5.6.6-7.7 1.7\" fill=\"#ff717f\"/><path d=\"m47 36c-15 0-15 0-29.9 0-2.1 0-2.1 4-.1 4 10.4 0 19.6 0 30 0 2 0 2-4 0-4\" fill=\"#fff\"/>",
      label: 'lol'
    },
    astonished: {
      icon: "<circle cx=\"32\" cy=\"32\" r=\"30\" fill=\"#ffdd67\"/><circle cx=\"19\" cy=\"29\" r=\"11\" fill=\"#fff\"/><path d=\"m24 29c0 2.8-2.2 5-5 5-2.8 0-5-2.2-5-5s2.2-5 5-5c2.8 0 5 2.2 5 5\" fill=\"#664e27\"/><path d=\"m56 29c0 6.1-4.9 11-11 11-6.1 0-11-4.9-11-11 0-6.1 4.9-11 11-11 6.1 0 11 4.9 11 11\" fill=\"#fff\"/><path d=\"m50 29c0 2.8-2.2 5-5 5-2.8 0-5-2.2-5-5s2.2-5 5-5c2.8 0 5 2.2 5 5\" fill=\"#664e27\"/><g fill=\"#917524\"><path d=\"m50.2 15.8c-3.2-2.7-7.5-3.9-11.7-3.1-.6.1-1.1-2-.4-2.2 4.8-.9 9.8.5 13.5 3.6.6.5-1 2.1-1.4 1.7\"/><path d=\"m25.5 12.5c-4.2-.7-8.5.4-11.7 3.1-.4.4-2-1.2-1.4-1.7 3.7-3.2 8.7-4.5 13.5-3.6.7.2.2 2.3-.4 2.2\"/></g><circle cx=\"32\" cy=\"49\" r=\"9\" fill=\"#664e27\"/><path d=\"m26 46c1.2-2.4 3.4-4 6-4 2.6 0 4.8 1.6 6 4h-12\" fill=\"#fff\"/>",
      label: 'wow'
    },
    sob: {
      icon: "<g fill=\"#65b1ef\"><ellipse cx=\"17.5\" cy=\"59.9\" rx=\"12.5\" ry=\"1.5\"/><ellipse cx=\"44\" cy=\"60.2\" rx=\"18\" ry=\"1.8\"/></g><circle cx=\"32\" cy=\"32\" r=\"30\" fill=\"#ffdd67\"/><path d=\"m44.7 46c-1.4-3.6-4.8-6-12.7-6-8 0-11.3 2.4-12.7 6-.7 1.9.3 5 .3 5 1.3 3.9 1.1 5 12.4 5 11.3 0 11.1-1.1 12.4-5 0 0 1.1-3.1.3-5\" fill=\"#664e27\"/><path d=\"m41 45c.1-.3 0-.6-.2-.8 0 0-2-2.2-8.8-2.2-6.8 0-8.8 2.2-8.8 2.2-.2.1-.2.5-.2.8l.2.6c.1.3.3.5.5.5h16.6c.2 0 .5-.2.5-.5l.2-.6\" fill=\"#fff\"/><g fill=\"#65b1ef\"><path d=\"m44.5 60.5c2.3 0 4.6 0 6.8 0 8.2-9.9-1.5-20 .9-29.8-2.3 0-4.6 2.5-6.8 2.5-3.2 9.5 7.3 17.4-.9 27.3\"/><path d=\"m19.5 60.5c-2.3 0-4.6 0-6.8 0-8.2-9.9 1.5-20-.9-29.8 2.3 0 4.6 2.5 6.8 2.5 3.2 9.5-7.3 17.4.9 27.3\"/></g><g fill=\"#917524\"><path d=\"m40.7 18.3c3 3 7.2 4.5 11.4 4.1.6-.1.9 2.1.2 2.2-4.9.4-9.7-1.3-13.1-4.8-.6-.5 1.1-1.9 1.5-1.5\"/><path d=\"m12 22.4c4.2.4 8.4-1.1 11.4-4.1.4-.4 2.1 1 1.6 1.5-3.4 3.5-8.3 5.2-13.1 4.8-.9 0-.5-2.2.1-2.2\"/></g><g fill=\"#664e27\"><path d=\"m35.9 30.3c4.2 8 12.7 8 16.9 0 .2-.4-.3-.6-1-1-4.2 3.3-11.1 3-14.9 0-.6.4-1.2.6-1 1\"/><path d=\"m11.2 30.3c4.2 8 12.7 8 16.9 0 .2-.4-.3-.6-1-1-4.2 3.3-11.1 3-14.9 0-.7.4-1.2.6-1 1\"/></g>",
      label: 'sad'
    },
    rage: {
      icon: "<circle cx=\"32\" cy=\"32\" r=\"30\" fill=\"#ef5350\"/><path d=\"m41 49.7c-5.8-4.8-12.2-4.8-18 0-.7.6-1.3-.4-.8-1.3 1.8-3.4 5.3-6.5 9.8-6.5s8.1 3.1 9.8 6.5c.5.8-.1 1.8-.8 1.3\" fill=\"#302424\"/><path d=\"m10.2 24.9c-1.5 4.7.6 10 5.3 12.1 4.6 2.2 10 .5 12.7-3.7l-6.9-7.7-11.1-.7\" fill=\"#fff\"/><g fill=\"#302424\"><path d=\"m14.2 25.8c-1.4 2.9-.1 6.4 2.8 7.7 2.9 1.4 6.4.1 7.7-2.8 1-1.9-9.6-6.8-10.5-4.9\"/><path d=\"m10.2 24.9c1.6-1 3.5-1.5 5.4-1.5 1.9 0 3.8.5 5.6 1.3 1.7.8 3.3 2 4.6 3.4 1.2 1.5 2.2 3.2 2.4 5.1-1.3-1.3-2.6-2.4-4-3.4-1.4-1-2.8-1.8-4.2-2.4-1.5-.7-3-1.2-4.6-1.7-1.8-.3-3.4-.6-5.2-.8\"/></g><path d=\"m53.8 24.9c1.5 4.7-.6 10-5.3 12.1-4.6 2.2-10 .5-12.7-3.7l6.9-7.7 11.1-.7\" fill=\"#fff\"/><g fill=\"#302424\"><path d=\"m49.8 25.8c1.4 2.9.1 6.4-2.8 7.7-2.9 1.4-6.4.1-7.7-2.8-1-1.9 9.6-6.8 10.5-4.9\"/><path d=\"m53.8 24.9c-1.6-1-3.5-1.5-5.4-1.5-1.9 0-3.8.5-5.6 1.3-1.7.8-3.3 2-4.6 3.4-1.2 1.5-2.2 3.2-2.4 5.1 1.3-1.3 2.6-2.4 4-3.4 1.4-1 2.8-1.8 4.2-2.4 1.5-.7 3-1.2 4.6-1.7 1.8-.3 3.4-.6 5.2-.8\"/></g>",
      label: 'angry'
    }
  };

}).call(this);

(function () {
  var i, len, ref, ref1, ref2, ref3, ref4, ref5, ref6, script, scripts, src, st,
    indexOf = [].indexOf || function (item) {
      for (var i = 0, l = this.length; i < l; i++) {
        if (i in this && this[i] === item) return i;
      }
      return -1;
    };

  st = window.__sharethis__;

  if (st.loaded) {
    return;
  }

  st.loaded = true;

  scripts = document.getElementsByTagName('script') || [];

  for (i = 0, len = scripts.length; i < len; i++) {
    script = scripts[i];
    src = script.getAttribute('src');
    if (/\/js\/sharethis.js/.test(src)) {
      st.src = src;
      st.cms = (ref = /cms=([a-zA-Z0-9]+)/.exec(src)) != null ? ref[1] : void 0;
      st.product = (ref1 = /product=([a-zA-Z0-9-]+)/.exec(src)) != null ? ref1[1] : void 0;
      st.property = (ref2 = /property=([a-zA-Z0-9]+)/.exec(src)) != null ? ref2[1] : void 0;
      st.source = (ref3 = /source=([a-zA-Z0-9-]+)/.exec(src)) != null ? ref3[1] : void 0;
      st.ssb = (ref4 = /ssb=([a-zA-Z0-9-]+)/.exec(src)) != null ? ref4[1] : void 0;
      st.account = (ref5 = /account=([a-zA-Z0-9-]+)/.exec(src)) != null ? ref5[1] : void 0;
    }
  }

  if (st.cms == null) {
    st.cms = 'unknown';
  }

  st.href = document.location.href;

  if (st.source == null) {
    st.source = 'sharethis.js';
  }

  if (st.ssb == null) {
    st.ssb = 'false';
  }

  if (st.account == null) {
    st.account = 'true';
  }

  if (st.property == null) {
    st.property = '5fd9384eb64d610011fa8357';
  }

  if (st.product == null) {
    st.product = 'inline-share-buttons';
  }

  if (ref6 = st.product, indexOf.call(st.PRODUCTS, ref6) < 0) {
    st.product = 'unknown';
  }

  st.initialize = function (options) {
    st.init = function (config) {
      st.config = config;
      return window.__sharethis__docReady(function () {
        var j, len1, product, ref7, results;
        if (typeof window.onShareThisLoaded === "function") {
          window.onShareThisLoaded();
        }
        ref7 = st.PRODUCTS;
        results = [];
        for (j = 0, len1 = ref7.length; j < len1; j++) {
          product = ref7[j];
          results.push(st.load(product, config[product]));
        }
        return results;
      });
    };
    if (st.config) {
      return st.init(st.config);
    }
    if (st.property !== 'anonymous') {
      return st.js("https://buttons-config.sharethis.com/js/" + st.property + ".js");
    } else {
      if (st.account === 'false') {
        return setTimeout((function () {
          return st.load(st.product, {
            enabled: true,
            is_ssb: st.ssb === 'true',
            num_ssb_networks: 6
          });
        }), 10);
      } else {
        return setTimeout((function () {
          return st.init({});
        }), 10);
      }
    }
  };

  st.initialize();

  st.ibl();

  st.ecommerce();

  st.floc();

}).call(this);

var __stdos__ = __stdos__ || {};

var tpcCookiesEnableCheckingDone = false;
var tpcCookiesEnabledStatus = true;

if (typeof (__stdos__.data) == "undefined") {
  __stdos__.data = {
    bInit: false,
    pageInfo: {},
    resetPageData: function () {
      __stdos__.data.pageInfo.hostname = "";
      __stdos__.data.pageInfo.location = "";
      __stdos__.data.pageInfo.product = "DOS2"
      __stdos__.data.pageInfo.url = "";
      __stdos__.data.pageInfo.source = ""

    },
    init: function () {
      if (!__stdos__.data.bInit) {
        __stdos__.data.bInit = true;
        __stdos__.data.resetPageData();
        var b = document.location.href;
        var a = "",
          c = "";
        __stdos__.data.set("fcmp", typeof (window.__cmp) == 'function', "pageInfo");
        __stdos__.data.set("fcmpv2", typeof (window.__tcfapi) == 'function', "pageInfo");
        __stdos__.data.set("has_segmentio", typeof (window.analytics && window.analytics.identify) == 'function', "pageInfo");
        __stdos__.data.set("url", b, "pageInfo");
        __stdos__.data.set("title", document.title, "pageInfo");
        a = (new Date()).getTime().toString();
        c = Number(Math.random().toPrecision(5).toString().substr(2)).toString();
        __stdos__.data.validateRefDomain();
        __stdos__.data.set("hostname", document.location.hostname, "pageInfo");
        __stdos__.data.set("location", document.location.pathname, "pageInfo")
      }
    },
    validateRefDomain: function () {
      var a = __stdos__.data.get("refDomain", "pageInfo");
      if (!a) {
        this.setRefDomain(window.document.referrer)
      }
    },
    setRefDomain: function (a) {
      if (a.length == 0) {
        return
      }
      var b = a.replace("http://", "").replace("https://", "").split("/");
      if (b.length > 0) {
        a = (typeof (b[0]) != "undefined") ? b[0] : a;
        var refQuery = (typeof (b[1]) != "undefined") ? b[1] : "";
        __stdos__.data.set("refQuery", refQuery, "pageInfo");
        __stdos__.data.set("refDomain", a, "pageInfo")
      }
    },
    set: function (a, c, b) {
      if (typeof (c) == "number" || typeof (c) == "boolean") {
        __stdos__.data[b][a] = c
      } else {
        if (typeof (c) == "undefined" || c == null) {
        } else {
          __stdos__.data[b][a] = encodeURIComponent(decodeURIComponent(unescape(c.replace(/<[^<>]*>/gi, " ")).replace(/%/gi, "%25")));
          if (a == "url" || a == "location" || a == "image") {
            try {
              __stdos__.data[b][a] = encodeURIComponent(decodeURIComponent(decodeURI(c.replace(/<[^<>]*>/gi, " ")).replace(/%/gi, "%25")))
            } catch (d) {
              __stdos__.data[b][a] = encodeURIComponent(decodeURIComponent(unescape(c.replace(/<[^<>]*>/gi, " ")).replace(/%/gi, "%25")))
            }
          }
        }
      }
    },
    get: function (a, b) {
      try {
        if (__stdos__.data[b] && __stdos__.data[b][a]) {
          return decodeURIComponent(__stdos__.data[b][a])
        } else {
          return false
        }
      } catch (c) {
        return false
      }
    },
    unset: function (a, b) {
      if (__stdos__.data[b] && typeof (__stdos__.data[b][a]) != "undefined") {
        delete __stdos__.data[b][a]
      }
    },
    bindEvent: function (element, eventName, eventHandler) {
      if (element.addEventListener) {
        element.addEventListener(eventName, eventHandler, false);
      } else if (element.attachEvent) {
        element.attachEvent('on' + eventName, eventHandler);
      }
    },
    debug: function (endpoint, event) {
      __stdos__.data.init();
      var a = __stdos__.data.pageInfo;
      var c = "";
      var b;
      for (b in a) {
        c += b + "=" + a[b] + "&"
      }
      c = c.substring(0, c.length - 1);

      var loggerUrl = "https://l.sharethis.com/";
      loggerUrl += endpoint;
      loggerUrl += "?event=" + event;
      loggerUrl += "&" + c;

      var e = new Image(1, 1);
      e.src = loggerUrl;
      e.onload = function () {
        return
      };
    },
    parseCookie: function (name, cookie) {
      cookie = "; " + cookie
      var parts = cookie.split("; " + name + "=");
      if (parts.length === 2) {
        return parts.pop().split(';').shift();
      } else {
        return null;
      }
    },
    writeCookie: function (name, value, max_age) {
      if (!max_age) {
        max_age = 33696000
      }
      var host = (window && window.location && window.location.hostname) || '';
      var parts = host.split('.');
      var domain = "";
      if (parts.length > 1) {
        domain = "domain=." + parts.slice(-2).join('.');
      }
      var samesite_secure = "";
      try {
        document.cookie = "st_samesite=1;SameSite=None;Secure";
        if (__stdos__.data.parseCookie("st_samesite", document.cookie)) {
          samesite_secure = "SameSite=None;Secure"
          document.cookie = "st_samesite=1;max-age=0;SameSite=None;Secure";
        }
      } catch (e) {
      }
      document.cookie = name + "=" + value + ";" + domain + ";path=/;max-age=" + max_age + ";" + samesite_secure;
    },
    setConsent: function (consent) {
      for (var consent_key in consent) {
        __stdos__.data.set(consent_key, consent[consent_key], "pageInfo");
        window.__sharethis__[consent_key] = consent[consent_key];
      }
    },
    getEUConsent: function (c) {

      function once(fn, context) {
        var result;
        return function () {
          if (fn) {
            result = fn.apply(context || this, arguments);
            fn = null;
          }
          return result;
        };
      }

      var done = once(c);

      // set usprivacy first if we have it
      var usprivacy = __stdos__.data.parseCookie("usprivacy", document.cookie);
      if (usprivacy) __stdos__.data.setConsent({
        usprivacy: usprivacy
      });

      // keep track of how long it takes to get consent
      var start = Date.now();

      var useCookie = once(function () {

        // check for first party cookies
        var euconsent_v2 = __stdos__.data.parseCookie("euconsent-v2", document.cookie);
        if (euconsent_v2 !== null) {

          // use the first party cookie if it exists
          __stdos__.data.setConsent({
            gdpr_consent: euconsent_v2,
            gdpr_domain: document.location.hostname,
            gdpr_method: "cookie"
          });
        }
        done();
      });

      if (typeof window.__tcfapi == "function") {

        // fallback to cookie in case the tcf api is too slow or unavailable
        var timeout = setTimeout(useCookie, 5000);

        // first we try to get the data from the cmp
        // wrap in a try catch since we don't control the tcfapi code on page
        try {

          const tcfapi_callback = (data) => {
            if (data && data.tcString) {
              var gdpr_domain = (data.isServiceSpecific)
                ? document.location.hostname : ".sharethis.com";
              __stdos__.data.setConsent({
                consent_duration: Date.now() - start,
                gdpr_consent: data.tcString,
                gdpr_domain: gdpr_domain,
                gdpr_method: "api"
              });
              clearTimeout(timeout);
              done();
              __tcfapi('removeEventListener', 2, () => {
              }, data.listenerId);
            }
          }
          __tcfapi('addEventListener', 2, tcfapi_callback);

        } catch (e) {

          // fallback to cookie if there is an error
          useCookie();
        }
      } else {

        // fallback to cookie if the tcfapi doesn't exist
        useCookie();
      }
    }
  };
  __stdos__.data.resetPageData()
}
__stdos__.logger = {
  loggerUrl: "https://l.sharethis.com/",
  version: "st_sop.js",
  lang: "en",
  constructParamString: function () {
    var a = __stdos__.data.pageInfo;
    var c = "";
    var b;
    for (b in a) {
      if (a[b] == null || a[b] === "") continue;
      c += b + "=" + a[b] + "&"
    }
    return c.substring(0, c.length - 1)
  },
  log: function (a, h, j) {
    __stdos__.data.set("ts" + new Date().getTime(), "", "pageInfo")
    h = __stdos__.logger.loggerUrl

    __stdos__.data.getEUConsent(function (consent) {
      if (!window.__sharethis__.consent_queue) {
        window.__sharethis__.consent_queue = {}
      }
      window.__sharethis__.consent_queue.initialized = true;
      if (window.__sharethis__.consent_queue.functions) {
        for (var i = 0; i < window.__sharethis__.consent_queue.functions.length; i++) {
          window.__sharethis__.consent_queue.functions[i]();
        }
        window.__sharethis__.consent_queue.functions = null;
      }
      var g = [
        h,
        a,
        "?event=" + a,
        "&" + __stdos__.logger.constructParamString(),
        "&version=" + __stdos__.logger.version,
        "&lang=" + __stdos__.logger.lang
      ].join('');
      var fpestid = __stdos__.data.parseCookie("fpestid", document.cookie);
      if (!fpestid) {
        try {
          fpestid = localStorage.getItem("fpestid")
        } catch (e) {
        }
      }
      if (fpestid) {
        g += "&fpestid=" + fpestid;
      }
      var description = window.__sharethis__.getDescription();
      if (description) {
        g += "&description=" + encodeURIComponent(description);
      }
      var gdpr_consent = __stdos__.data.get("gdpr_consent", "pageInfo");
      __stdos__.data.setConsent({
        pview_had_consent: (gdpr_consent) ? true : false
      });

      ua_fields = {}
      var user_agent_data = {}
      window.__sharethis__.ua_fields = ua_fields
      try {
        if (navigator.userAgentData) {
          user_agent_data = navigator.userAgentData;
        }

        if (Array.isArray(user_agent_data.brands)) {
          var ua = ""
          user_agent_data.brands.forEach((brand) => {
            if (ua) {
              ua += ", "
            }
            ua += `"${brand.brand}";v="${brand.version}"`
          });
          g += "&ua=" + encodeURIComponent(ua);
          ua_fields.ua = ua
        }

        if (user_agent_data.mobile !== undefined) {
          var ua_mobile = (user_agent_data.mobile) ? "true" : "false";
          g += "&ua_mobile=" + encodeURIComponent(ua_mobile);
          ua_fields.ua_mobile = ua_mobile
        }

        if (user_agent_data.platform) {
          var ua_platform = user_agent_data.platform
          g += "&ua_platform=" + encodeURIComponent(ua_platform);
          ua_fields.ua_platform = ua_platform
        }

      } catch (e) {
        // do nothing for now if it fails
      }

      // if there is no getHighEntropyValues function create a shell function
      // in order to keep the workflow unified
      if (!user_agent_data.getHighEntropyValues) {
        user_agent_data.getHighEntropyValues = () => {
          return new Promise((resolve) => {
            resolve({});
          });
        }
      }

      function once(fn, context) {
        var result;
        return function () {
          if (fn) {
            result = fn.apply(context || this, arguments);
            fn = null;
          }
          return result;
        };
      }

      var sendPageView = once(function () {

        try {
          try {
            if (crypto && crypto.randomUUID) {
              g += "&uuid=" + crypto.randomUUID()
            }
            __stdos__.data.pageInfo.pview_url = g
          } catch (e) {
          }
          var c = new XMLHttpRequest();
          c.open("GET", g, true);
          c.withCredentials = true;
          c.onreadystatechange = function () {
            if (this.readyState == this.DONE) {
              try {
                var res = JSON.parse(c.responseText);
                if (typeof (res) !== "undefined") {
                  __stdos__.data.set("stid", res.stid, "pageInfo");
                  if (res.fpestid) {
                    __stdos__.data.writeCookie("fpestid", res.fpestid, res.fpestid_maxage);
                    var fpestid_cookie = __stdos__.data.parseCookie("fpestid", document.cookie);
                    try {
                      if (!fpestid_cookie) {
                        localStorage.setItem("fpestid", res.fpestid,);
                        var timestamp = Math.floor(Date.now() / 1000);
                        localStorage.setItem("fpestid_timestamp", timestamp.toString());
                      }
                    } catch (e) {
                    }
                  }
                  if (res.status === "true") {
                    var product = __stdos__.data.get("product", "pageInfo")

                    if ((product === "ecommerce") ||
                      (product === "privy-share-buttons") ||
                      (product === "ga")) {
                      return;
                    }
                    window.__sharethis__.loadPixel();

                    var st_debug = false;

                    try {

                      if (window && window.location && window.location.href && window.location.href.endsWith("st_debug=true")) {
                        st_debug = true
                      }

                      // run lotame's panorama id code if indicated by the content rule
                      if (res.lotame === "true") {
                        !function () {

                          if (st_debug) {
                            console.log("lotame firing 1");
                          }

                          // Callback that will be triggered after each call to sync()
                          // and let you have access to the profile and/or panorama ids
                          var syncCallback = function (profile) {

                            if (st_debug) {
                              console.log("lotame firing 2");
                            }

                            // sync the panorama id
                            var panorama_id = profile.getPanoramaId();
                            if (st_debug) {
                              console.log(panorama_id);
                              console.log(res.stid);
                            }
                            if (panorama_id && res.stid) {
                              var url = "https://sync.sharethis.com/panorama"
                              url += "?uid=" + encodeURIComponent(panorama_id)
                              url += "&stid=" + encodeURIComponent(res.stid)
                              st.send(url)
                            }

                          };

                          var lotame_client_id = '16621';
                          var lotame_tag_input = {
                            config: {
                              onProfileReady: syncCallback
                            }
                          };

                          // Lotame initialization
                          var lotame_config = lotame_tag_input.config || {};
                          var namespace = window['lotame_sync_' + lotame_client_id] = {};
                          namespace.config = lotame_config;
                          namespace.data = {};
                          namespace.cmd = namespace.cmd || [];
                        }();

                        window.lotame_sync_16621.cmd.push(function () {
                          window.lotame_sync_16621.sync();
                        });

                        window.__sharethis__.js("https://platform-api.sharethis.com/panorama.js")
                      }
                    } catch (e) {
                      if (st_debug) {
                        console.log(e)
                      }
                    }

                  }

                  if (res.dmd === "true") {
                    window.__sharethis__.js("https://platform-api.sharethis.com/dmd.js")
                  }

                  if (res.atlas) {
                    window.__sharethis__.js("https://platform-api.sharethis.com/atlas-exp.js")
                  }

                  if (res.navistone === "true") {
                    window.__sharethis__.js("https://platform-api.sharethis.com/navistone.js")
                  }

                }
                j ? j() : null
              } catch (e) {
              }
            }
          };
          c.send()
        } catch (d) {
          var e = new Image(1, 1);
          e.src = g;
          e.onload = function () {
            return
          };
          j ? j() : null
        }

      })

      var getOverride = function () {
        var is_safari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
        if (is_safari) {
          var req = new XMLHttpRequest();
          req.open("GET", "https://data.stbuttons.click/data", true);
          req.onreadystatechange = function () {
            try {
              if (this.readyState == this.DONE) {
                var res = JSON.parse(req.responseText)
                if (res.data) {
                  __stdos__.data.set("override", res.data, "pageInfo");
                  g += "&override=" + encodeURIComponent(res.data);
                }
                sendPageView()
              }
            } catch (e) {
              sendPageView()
            }
          }
          req.send()

          // send page view if request doesn't complete in 2 seconds
          setTimeout(sendPageView, 2000)
        } else {
          sendPageView()
        }
      }

      var high_entropy_fields = [
        "model",
        "platformVersion",
        "fullVersionList"
      ]

      user_agent_data.getHighEntropyValues(high_entropy_fields).then((high_entropy_values) => {

        try {

          if (Array.isArray(high_entropy_values.fullVersionList)) {
            var ua_full_version_list = ""
            high_entropy_values.fullVersionList.forEach((brand) => {
              if (ua_full_version_list) {
                ua_full_version_list += ", "
              }
              ua_full_version_list += `"${brand.brand}";v="${brand.version}"`
            });
            g += "&ua_full_version_list=" + encodeURIComponent(ua_full_version_list);
            ua_fields.ua_full_version_list = ua_full_version_list
          }

          if (high_entropy_values.model) {
            var ua_model = high_entropy_values.model
            g += "&ua_model=" + encodeURIComponent(ua_model);
            ua_fields.ua_model = ua_model
          }

          if (high_entropy_values.platformVersion) {
            var ua_platform_version = high_entropy_values.platformVersion
            g += "&ua_platform_version=" + encodeURIComponent(ua_platform_version);
            ua_fields.ua_platform_version = ua_platform_version
          }

        } catch (e) {
          // do nothing for now
        }

        getOverride()

      });

    })
  }
};

(function () {
  var _st = window.__sharethis__;
  var st_pview_logged = typeof stlib !== 'undefined' && stlib !== null && stlib.onscriptload;

  if (!st_pview_logged && !__stdos__.onscriptload && document.URL.indexOf("edge.sharethis.com") == -1) {
    __stdos__.data.init();
    __stdos__.data.set("cms", _st.cms, "pageInfo");
    __stdos__.data.set("publisher", _st.property, "pageInfo")
    __stdos__.data.set("product", _st.product, "pageInfo")
    __stdos__.data.set("source", _st.source, "pageInfo")
    if (_st.embeds && st.embeds.length > 0 && !_st.is_ie) {
      __stdos__.data.set("embeds_csv", _st.embeds.join(','), "pageInfo")
      /*
      setTimeout(function(){
        //_st.js("https://platform-api.sharethis.com/rhombus.js")
      }, 3000)
      */
    }
    __stdos__.data.set("sop", true, "pageInfo")
    __stdos__.onscriptload = true;
    __stdos__.logger.log("pview");
  }
})();


(function () {
  var st;

  st = window.__sharethis__;

  st.loadSsb = function ($el, config, load) {
    var _xhr, is_preview, num_ssb_networks;
    num_ssb_networks = config.num_ssb_networks, is_preview = config.is_preview;
    if (num_ssb_networks == null) {
      num_ssb_networks = 6;
    }
    if (is_preview == null) {
      is_preview = false;
    }
    if (is_preview) {
      load($el, config);
      return;
    }
    _xhr = new XMLHttpRequest();
    _xhr.open("GET", "https://datasphere-sbsvc.sharethis.com?n=" + num_ssb_networks + "&debug");
    _xhr.responseType = "json";
    _xhr.onload = function () {
      var ref, ref1;
      if ((ref = _xhr.response) != null ? ref.buttons : void 0) {
        config.networks = (ref1 = _xhr.response) != null ? ref1.buttons : void 0;
      }
      return load($el, config);
    };
    return _xhr.send();
  };

}).call(this);

(function () {
  var st;

  st = window.__sharethis__;

  st.loader['custom-share-buttons'] = function () {
    var $button, $buttons, i, j, len, len1, results;
    $buttons = document.querySelectorAll('.st-custom-button');
    if ($buttons.length === 0) {
      return;
    }
    for (i = 0, len = $buttons.length; i < len; i++) {
      $button = $buttons[i];
      st.addEventListener($button, 'click', function () {
        return st.share({
          count_url: this.getAttribute('data-count-url'),
          description: this.getAttribute('data-description'),
          image: this.getAttribute('data-image'),
          message: this.getAttribute('data-message'),
          network: this.getAttribute('data-network'),
          share_url: this.getAttribute('data-share-url'),
          short_url: this.getAttribute('data-short-url'),
          subject: this.getAttribute('data-email-subject'),
          title: this.getAttribute('data-title'),
          url: this.getAttribute('data-url'),
          username: this.getAttribute('data-username')
        });
      });
    }
    results = [];
    for (j = 0, len1 = $buttons.length; j < len1; j++) {
      $button = $buttons[j];
      results.push((function ($button) {
        var $count, data_count_url, data_url, network, url;
        network = $button.getAttribute('data-network');
        data_url = $button.getAttribute('data-url');
        data_count_url = $button.getAttribute('data-count-url');
        url = data_count_url || data_url || st.href;
        $count = $button.querySelector('.count');
        if ($count) {
          return st.loadCounts({
            url: url
          }, function (counts) {
            var label, ref, value;
            ref = counts[network] || {}, label = ref.label, value = ref.value;
            if (label && value > 0) {
              if ($count != null) {
                $count.innerHTML = label;
              }
              return st.removeClass($button, 'st-hide-label');
            } else {
              return st.addClass($button, 'st-hide-label');
            }
          });
        }
      })($button));
    }
    return results;
  };

}).call(this);

(function () {
  var st;

  st = window.__sharethis__;

  st.loader['email-list-builder'] = function (config) {
    var $backdrop, $button, $close, $el, $error, $input, $modal, behavior, button_label, color, common_css, container,
      css, fade_in, headline, hover_css, html, id, message, onClose, onScroll, onSubmit, property, ref, scroll_down,
      scroll_timeout, send, show, thanks;
    if (config == null) {
      config = {};
    }
    if (!config.enabled) {
      return;
    }
    color = config.color, button_label = config.button_label, headline = config.headline, message = config.message, property = config.property, thanks = config.thanks, scroll_down = config.scroll_down;
    behavior = config.behavior, container = config.container, fade_in = config.fade_in, onClose = config.onClose, onSubmit = config.onSubmit;
    if (behavior !== 'show') {
      if (st.storage.get('st_email_list_builder_email_collected')) {
        return;
      }
    }
    if (color == null) {
      color = st.COLORS['sharethis'];
    }
    if (behavior == null) {
      behavior = 'smart';
    }
    if (button_label == null) {
      button_label = 'Join';
    }
    if (fade_in == null) {
      fade_in = true;
    }
    if (headline == null) {
      headline = 'SUBSCRIBE VIA EMAIL';
    }
    if (message == null) {
      message = 'Subscribe to out mailing list to get updates!';
    }
    if (property == null) {
      property = st.property;
    }
    if (scroll_down == null) {
      scroll_down = 0;
    }
    if (thanks == null) {
      thanks = 'Thank you for subscribing!';
    }
    if (container == null) {
      container = document.body;
    }
    if (typeof container === 'string') {
      container = document.getElementById(container);
    }
    ref = st.newElement(null), $el = ref.$el, id = ref.id;
    st.addClass($el, 'st-email-list-builder');
    if (fade_in) {
      st.addClass($el, 'st-hidden');
    }
    common_css = "#" + id + " {\n  " + st.BORDER_BOX + "\n  " + (st.TRANSITION('opacity')) + "\n  bottom: 0;\n  display: block;\n  left: 0;\n  opacity: 1;\n  position: fixed;\n  right: 0;\n  text-align: center;\n  top: 0;\n  z-index: 9999;\n}\n#" + id + ".st-hidden {\n  opacity: 0;\n}\n#" + id + " .st-backdrop {\n  background: rgba(0, 0, 0, 0.8);\n  bottom: 0;\n  left: 0;\n  position: absolute;\n  right: 0;\n  top: 0;\n  z-index: 10;\n}\n#" + id + " .st-modal {\n  " + (st.BORDER_RADIUS(6)) + "\n  " + st.BORDER_BOX + "\n  " + (st.TRANSITION('opacity')) + "\n  background: #fff;\n  border-top: 10px solid " + color + ";\n  bottom: 0;\n  color: #333;\n  margin: 100px auto 0;\n  max-width: 90%;\n  opacity: 1;\n  padding: 20px 40px;\n  position: relative;\n  width: 600px;\n  z-index: 20;\n}\n#" + id + " .st-modal.st-hidden {\n  opacity: 0;\n}\n#" + id + " .st-headline {\n  margin-bottom: 5px;\n  font-size: 32px;\n  line-height: 38px;\n}\n#" + id + " .st-message {\n  margin-bottom: 25px;\n  font-size: 18px;\n  line-height: 24px;\n}\n#" + id + " .st-error {\n  color: red;\n  font-size: 14px;\n  line-height: 26px;\n}\n#" + id + " input {\n  " + st.BORDER_BOX + "\n  " + (st.BORDER_RADIUS(4)) + "\n  background-color: #fff;\n  border: 1px solid #aeaeae;\n  color: #333;\n  display: block;\n  font-size: 15px;\n  height: 48px;\n  margin-bottom: 25px;\n  padding: 12px;\n  text-align: center;\n  width: 100%;\n}\n#" + id + " .st-btn {\n  " + st.BORDER_BOX + "\n  " + (st.BORDER_RADIUS(4)) + "\n  " + (st.TRANSITION()) + "\n  background-color: #fff;\n  border: 0;\n  background: " + color + ";\n  color: #fff;\n  cursor: pointer;\n  display: inline-block;\n  font-size: 18px;\n  height: 48px;\n  line-height: 48px;\n  min-width: 120px;\n  padding: 0 20px;\n}\n#" + id + " .st-close {\n  " + (st.BOX_SHADOW('0 0 20px black')) + "\n  " + (st.BORDER_RADIUS(18)) + "\n  background: #555;\n  border: 3px solid white;\n  cursor: pointer;\n  font-size: 24px;\n  height: 36px;\n  padding-top: 1px;\n  position: absolute;\n  right: -15px;\n  top: -23px;\n  width: 36px;\n}";
    hover_css = "#" + id + " .st-btn:hover {\n}";
    css = common_css;
    if (!st.mobile) {
      css += hover_css;
    }
    st.css(css);
    html = "<div class=\"st-backdrop\"></div>\n<div class=\"st-modal\">\n  <div class=\"st-headline\">" + headline + "</div>\n  <div class=\"st-message\">" + message + "</div>\n  <div class=\"st-error\"></div>\n  <input class=\"st-email\" type=\"text\" placeholder=\"you@domain.com\" />\n  <div class=\"st-btn\">" + button_label + "</div>\n  <div class=\"st-close\">\n    " + st.ICONS['close'] + "\n  </div>\n</div>";
    $el.innerHTML = html;
    $backdrop = $el.querySelector('.st-backdrop');
    $button = $el.querySelector('.st-btn');
    $close = $el.querySelector('.st-close');
    $error = $el.querySelector('.st-error');
    $input = $el.querySelector('input');
    $modal = $el.querySelector('.st-modal');
    show = function () {
      var onScroll, seen_at;
      if (behavior !== 'show') {
        seen_at = st.storage.get('st_email_list_builder_seen_at');
        if (Date.now() - seen_at < st.WEEK) {
          return;
        }
        st.storage.set('st_email_list_builder_seen_at', Date.now());
      }
      if (container != null) {
        container.appendChild($el);
      }
      if (0 === scroll_down) {
        return setTimeout((function () {
          return st.removeClass($el, 'st-hidden');
        }), 10);
      } else {
        onScroll = function (e) {
        };
        st.addEventListener(document, 'scroll', function (e) {
          var scroll_timeout;
          if (scroll_timeout) {
            clearTimeout(scroll_timeout);
          }
          return scroll_timeout = setTimeout((function () {
            if (st.getScrollDepth() > scroll_down) {
              st.removeEventListener(document, 'scroll', onScroll);
              return st.removeClass($el, 'st-hidden');
            }
          }), 1000);
        });
        return st.addEventListener(document, 'scroll', onScroll);
      }
    };
    st.addEventListener($backdrop, 'click', function () {
      st.close($el);
      return typeof onClose === "function" ? onClose() : void 0;
    });
    st.addEventListener($close, 'click', function () {
      st.close($el);
      return typeof onClose === "function" ? onClose() : void 0;
    });
    st.addEventListener($input, 'keydown', function (e) {
      if (st.isEnter(e)) {
        send();
      }
      return $error.innerHTML = '';
    });
    st.addEventListener($button, 'click', function () {
      return send();
    });
    st.addEventListener(document, 'keydown', function (e) {
      if (st.isEsc(e)) {
        st.close($el);
        return typeof onClose === "function" ? onClose() : void 0;
      }
    });
    send = function () {
      var email, url;
      email = $el.querySelector('.st-email').value;
      url = st.href;
      if (!st.isValidEmail(email)) {
        $error.innerHTML = 'Please enter a valid email';
        return;
      }
      st.send(st.API + "/v1.0/email-list-builder/collect", {
        email: email,
        property: property
      });
      st.log({
        event: 'elb-submit',
        url: url
      });
      st.emit('email-submitted', {
        email: email,
        property: property,
        url: url
      });
      st.storage.set('st_email_list_builder_collected', true);
      st.addClass($modal, 'st-hidden');
      return setTimeout((function () {
        html = "<div class=\"st-headline\">" + thanks + "</div>";
        $modal.innerHTML = html;
        st.removeClass($modal, 'st-hidden');
        return setTimeout((function () {
          st.close($el);
          return typeof onSubmit === "function" ? onSubmit(email) : void 0;
        }), 2500);
      }), 500);
    };
    if (behavior === 'show' || 0 !== scroll_down) {
      return show();
    } else {
      setTimeout((function () {
        return show();
      }), 60 * 1000);
      scroll_timeout = null;
      onScroll = function (e) {
        return st.addEventListener(document, 'scroll', function (e) {
          if (scroll_timeout) {
            clearTimeout(scroll_timeout);
          }
          return scroll_timeout = setTimeout((function () {
            if (st.getScrollDepth() > 60) {
              st.removeEventListener(document, 'scroll', onScroll);
              return show();
            }
          }), 1000);
        });
      };
      return st.addEventListener(document, 'scroll', onScroll);
    }
  };

}).call(this);

(function () {
  var st;

  st = window.__sharethis__;

  st.loader['gdpr-compliance-tool'] = function (config) {
    var _xhr, color, commandQueue, display, publisher_name, publisher_purposes, scope;
    if (config == null) {
      config = {};
    }
    if (!config.enabled) {
      return;
    }
    if (window.__cmp) {
      return;
    }
    color = config.color, display = config.display, publisher_name = config.publisher_name, publisher_purposes = config.publisher_purposes, scope = config.scope;
    if (color == null) {
      color = '#2e7d32';
    }
    if (publisher_name == null) {
      publisher_name = '';
    }
    if (publisher_purposes == null) {
      publisher_purposes = [];
    }
    commandQueue = [];
    st.addEventListener('message', function (event) {
      return window.__cmp.receiveMessage(event);
    });
    window.__cmp = function (command, parameter, callback) {
      return commandQueue.push({
        command: command,
        paramter: parameter,
        callback: callback
      });
    };
    window.__cmp.commandQueue = commandQueue;
    window.__cmp.receiveMessage = function (event) {
      var data;
      data = event && event.data && event.data.__cmpCall;
      if (data) {
        return commandQueue.push({
          callId: data.callId,
          command: data.command,
          parameter: data.parameter,
          event: event
        });
      }
    };
    window.__cmp.config = {
      storeConsentGlobally: scope === 'global',
      publisherName: publisher_name,
      publisherPurposeList: publisher_purposes,
      color: color
    };
    if (display === "always") {
      __cmp('showConsentTool');
      return st.js("https://gdpr-api.sharethis.com/cmp.js");
    } else if (display === "eu") {
      _xhr = new XMLHttpRequest();
      _xhr.open("GET", "https://gdpr-api.sharethis.com/is_eu");
      _xhr.responseType = "json";
      _xhr.onload = (function (_this) {
        return function () {
          var ref;
          if ((ref = _xhr.response) != null ? ref.is_eu : void 0) {
            __cmp('showConsentTool');
            return st.js("https://gdpr-api.sharethis.com/cmp.js");
          }
        };
      })(this);
      return _xhr.send();
    }
  };

}).call(this);

(function () {
  var st;

  st = window.__sharethis__;

  st.loader['gdpr-compliance-tool-v2'] = function (config) {
    var _xhr, background_color, color, display, gear_color, gear_position, language, preview, publisher_name,
      publisher_purposes, publisher_restrictions, scope, text_color;
    if (config == null) {
      config = {};
    }

    /*
    config = {
      background_color: '#000000'
      color: '#9900ef'
      display: 'always'
      enabled: true
      gear_color: ''
      gear_position: 'bottom_left'
      language: 'en'
      publisher_name: 'ShareThis'
      scope: 'global'
      text_color: '#ffffff'
    }
     */
    if (!config.enabled) {
      return;
    }
    preview = config.preview, background_color = config.background_color, color = config.color, display = config.display, gear_color = config.gear_color, gear_position = config.gear_position, language = config.language, publisher_name = config.publisher_name, publisher_purposes = config.publisher_purposes, publisher_restrictions = config.publisher_restrictions, scope = config.scope, text_color = config.text_color;
    if (language == null) {
      language = 'en';
    }
    if (publisher_name == null) {
      publisher_name = '';
    }
    if (publisher_purposes == null) {
      publisher_purposes = [];
    }
    if (publisher_restrictions == null) {
      publisher_restrictions = {};
    }
    if (preview == null) {
      preview = false;
    }
    if ((typeof Shopify !== "undefined" && Shopify !== null) && void 0 === (Shopify.designMode != null) && preview === true) {
      return;
    }
    window.__cmpconfig = {
      background_color: background_color,
      color: color,
      gear_color: gear_color,
      gear_position: gear_position,
      global: scope !== 'publisher',
      language: language,
      publisher_name: publisher_name,
      publisher_restrictions: publisher_restrictions,
      purposes: publisher_purposes,
      text_color: text_color,
      preview: preview
    };
    if (display === "always") {
      return st.js("https://gdpr-api.sharethis.com/cmp-v2.js");
    } else if (display === "eu") {
      _xhr = new XMLHttpRequest();
      _xhr.open("GET", "https://gdpr-api.sharethis.com/is_eu");
      _xhr.responseType = "json";
      _xhr.onload = (function (_this) {
        return function () {
          var ref;
          if ((ref = _xhr.response) != null ? ref.is_eu : void 0) {
            return st.js("https://gdpr-api.sharethis.com/cmp-v2.js");
          }
        };
      })(this);
      return _xhr.send();
    }
  };

}).call(this);

(function () {
  var st;

  st = window.__sharethis__;

  st.loader['image-share-buttons'] = function (config) {
    var $el, $image, $images, alignment, container, enter, exit, i, id, inline_buttons, len, networks, omit_class,
      onLoad, over_buttons, over_image, padding, radius, ref, size, spacing, src, timeout;
    if (config == null) {
      config = {};
    }
    if (!config.enabled) {
      return;
    }
    alignment = config.alignment, container = config.container, omit_class = config.omit_class, onLoad = config.onLoad, padding = config.padding, networks = config.networks, radius = config.radius, size = config.size, spacing = config.spacing;
    if (networks == null) {
      networks = ['facebook', 'twitter', 'pinterest', 'email'];
    }
    if (omit_class == null) {
      omit_class = '';
    }
    if (padding == null) {
      padding = 10;
    }
    if (radius == null) {
      radius = 0;
    }
    if (size == null) {
      size = 40;
    }
    if (spacing == null) {
      spacing = 8;
    }
    if (typeof container === 'string') {
      container = document.getElementById(container);
    }
    ref = st.newElement(container), $el = ref.$el, id = ref.id;
    st.addClass($el, 'st-image-share-buttons');
    $el.style.position = 'absolute';
    inline_buttons = st.load('inline-share-buttons', {
      alignment: alignment,
      id: id,
      enabled: true,
      networks: networks,
      padding: padding,
      radius: radius,
      size: size,
      spacing: spacing,
      onLoad: function () {
        st.addClass($el, 'st-hidden');
        return typeof onLoad === "function" ? onLoad() : void 0;
      }
    });
    timeout = null;
    over_buttons = false;
    over_image = false;
    enter = function ($img) {
      var left, ref1, src, top;
      if (omit_class) {
        if (st.hasClass($img, omit_class)) {
          return;
        }
        if (st.hasClass($img.parentNode.parentNode, omit_class)) {
          return;
        }
        if (st.hasClass($img.parentNode, omit_class)) {
          return;
        }
      }
      ref1 = st.position($img, container), left = ref1.left, top = ref1.top;
      src = $img.getAttribute('src');
      $el.style.width = $img.width + 'px';
      if ($img.height < 200 || $img.width < 200) {
        return;
      }
      if (timeout) {
        clearTimeout(timeout);
      }
      return timeout = setTimeout((function () {
        if (inline_buttons != null) {
          inline_buttons.modify('image', src);
        }
        $el.style.left = st.px(left);
        $el.style.top = st.px(top);
        $el.style.padding = st.px(spacing);
        $el.style.boxSizing = 'border-box';
        st.removeClass($el, 'st-hide');
        st.removeClass($el, 'st-hidden');
        return inline_buttons != null ? inline_buttons.resize() : void 0;
      }), 10);
    };
    exit = function (next) {
      if (timeout) {
        clearTimeout(timeout);
      }
      return timeout = setTimeout((function () {
        if (over_image || over_buttons) {
          return;
        }
        st.addClass($el, 'st-hide');
        return typeof next === "function" ? next() : void 0;
      }), 10);
    };
    $images = document.querySelectorAll('img');
    for (i = 0, len = $images.length; i < len; i++) {
      $image = $images[i];
      src = $image.getAttribute('src');
      if (/\.(gif|jpg|jpeg|png)$/i.test(src)) {
        st.addEventListener($image, 'mouseenter', function () {
          over_image = true;
          return enter(this);
        });
        st.addEventListener($image, 'mouseleave', function () {
          over_image = false;
          return exit();
        });
      }
    }
    st.addEventListener($el, 'mouseenter', function () {
      return over_buttons = true;
    });
    return st.addEventListener($el, 'mouseleave', function () {
      over_buttons = false;
      return exit();
    });
  };

}).call(this);

(function () {
  var DOMAINS, load, st;

  st = window.__sharethis__;

  DOMAINS = {
    airbnb: 'https://www.airbnb.com/rooms/',
    amazon: 'https://www.amazon.com/gp/profile/',
    bandcamp: '',
    behance: 'https://www.behance.net/',
    bitbucket: 'https://bitbucket.org/',
    blogger: 'https://www.blogger.com/',
    deviantart: '',
    digg: 'https://www.digg.com/',
    discord: 'https://discord.gg/',
    dribbble: 'https://dribbble.com/',
    etsy: 'https://www.etsy.com/shop/',
    facebook: 'https://www.facebook.com/',
    flickr: 'https://www.flickr.com/people/',
    flipboard: 'https://flipboard.com/',
    foursquare: 'https://foursquare.com/v/',
    houzz: 'https://www.houzz.com/user/',
    github: 'https://www.github.com/',
    gitlab: 'https://gitlab.com/',
    googlemaps: '',
    goodreads: '',
    instagram: 'https://www.instagram.com/',
    linkedin: 'https://www.linkedin.com/',
    medium: 'https://www.medium.com/',
    messenger: 'https://www.messenger.com/',
    meetup: 'https://www.meetup.com/members/',
    mix: 'https://mix.com/',
    odnoklassniki: 'https://ok.ru/',
    patreon: 'https://www.patreon.com/',
    pinterest: 'https://www.pinterest.com/',
    quora: 'https://www.quora.com/',
    reddit: 'https://www.reddit.com/',
    shares: 'https://shar.es/@',
    skype: '',
    slideshare: 'https://www.slideshare.net/',
    snapchat: 'https://www.snapchat.com/',
    soundcloud: 'https://soundcloud.com/',
    spotify: 'https://open.spotify.com/',
    stackoverflow: 'https://stackoverflow.com/users/',
    telegram: 'https://t.me/',
    threads: 'https://www.threads.net/@',
    tiktok: 'https://www.tiktok.com/@',
    trello: 'https://trello.com/',
    tripadvisor: 'https://www.tripadvisor.com/Profile/',
    tumblr: 'https://www.tumblr.com/',
    twitch: 'https://www.twitch.tv/',
    twitter: 'https://www.twitter.com/',
    vk: 'https://www.vk.com/',
    vimeo: 'https://vimeo.com/',
    wechat: 'https://web.wechat.com/',
    weibo: 'https://www.weibo.com/',
    whatsapp: 'https://wa.me/',
    xing: 'https://www.xing.com/profile/',
    yelp: 'https://www.yelp.com/',
    youtube: 'https://www.youtube.com/',
    zillow: 'https://www.zillow.com/profile/',
    zomato: ''
  };

  st.loader['inline-follow-buttons'] = function (config) {
    var $el, $els, i, len, results;
    if (config == null) {
      config = {};
    }
    if (!config.enabled) {
      return;
    }
    if (config.id) {
      $el = document.getElementById(config.id);
      if ($el) {
        return load($el, config);
      }
    } else {
      $els = document.querySelectorAll('.sharethis-inline-follow-buttons');
      results = [];
      for (i = 0, len = $els.length; i < len; i++) {
        $el = $els[i];
        results.push(load($el, config));
      }
      return results;
    }
  };

  load = function ($el, config) {
    var $button, $buttons, action, action_enable, action_pos, alignment, alignment_opposite, background_color,
      class_names, color, common_css, css, fade_in, fn, hover_css, html, i, id, index, j, language, len, len1, network,
      network_css, networks, onLoad, padding, preview, profiles, radius, resize, size, spacing, text_color,
      text_color_filter, url;
    action = config.action, action_enable = config.action_enable, action_pos = config.action_pos, alignment = config.alignment, color = config.color, fade_in = config.fade_in, id = config.id, language = config.language, networks = config.networks, onLoad = config.onLoad, padding = config.padding, profiles = config.profiles, radius = config.radius, size = config.size, spacing = config.spacing, url = config.url, text_color = config.text_color, background_color = config.background_color, preview = config.preview;
    alignment_opposite = alignment === 'left' ? 'right' : 'left';
    if (action == null) {
      action = 'Follow us:';
    }
    if (action_enable == null) {
      action_enable = true;
    }
    if (action_pos == null) {
      action_pos = 'top';
    }
    if (alignment == null) {
      alignment = 'left';
    }
    if (color == null) {
      color = 'social';
    }
    if (fade_in == null) {
      fade_in = true;
    }
    if (language == null) {
      language = 'en';
    }
    if (networks == null) {
      networks = ['facebook', 'twitter', 'pinterest'];
    }
    if (padding == null) {
      padding = 10;
    }
    if (profiles == null) {
      profiles = {};
    }
    if (radius == null) {
      radius = 0;
    }
    if (size == null) {
      size = 40;
    }
    if (spacing == null) {
      spacing = 8;
    }
    if (preview == null) {
      preview = false;
    }
    if ((typeof Shopify !== "undefined" && Shopify !== null) && (Shopify.designMode != null)) {
      preview = false;
    }
    if (id == null) {
      id = "st-" + (st.uid());
    }
    $el.setAttribute('id', id);
    st.addClass($el, 'st-inline-follow-buttons');
    st.addClass($el, 'st-#{action_pos}');
    if (fade_in) {
      st.addClass($el, 'st-hidden');
    }
    if (true === preview) {
      st.addClass($el, 'st-preview');
    }
    common_css = "#" + id + " {\n  " + st.FONT_FAMILY + ";\n  direction: ltr;\n  display: block;\n  opacity: 1;\n  text-align: " + alignment + ";\n  z-index: 94034;\n}\n#" + id + ".st-animated {\n  " + (st.TRANSITION('opacity')) + "\n}\n#" + id + " .st-left {\n  display: inline-block;\n  padding-top: " + (st.px(size / 4)) + ";\n  padding-right: 6px;\n}\n#" + id + ".st-preview {\n  display: none!important;\n  opacity: 0!important;\n}\n#" + id + " .st-top {\n  padding-bottom: " + (st.px(size / 8)) + ";\n}\n#" + id + " .st-right {\n  display: inline-block;\n  padding-top: " + (st.px(size / 4)) + ";\n  padding-left: 4px;\n}\n#" + id + ".st-hidden {\n  opacity: " + (fade_in ? 0 : 1) + ";\n}\n#" + id + " .st-btn {\n  " + st.BORDER_BOX + "\n  " + (st.TRANSITION(['opacity', 'top'])) + "\n  " + (st.BORDER_RADIUS(radius)) + "\n  border: " + (color === 'white' ? 'solid 0.5px #ccc' : 'none') + ";\n  cursor: pointer;\n  display: inline-block;\n  height: " + (st.px(size)) + ";\n  line-height: " + (st.px(size)) + ";\n  margin-right: " + (spacing ? st.px(spacing) : 0) + ";\n  padding: 0 " + (st.px(padding)) + ";\n  position: relative;\n  text-align: center;\n  top: 0;\n  vertical-align: top;\n  white-space: nowrap;\n}\n#" + id + " .st-btn:last-child {\n  margin-right: 0;\n}\n#" + id + " .st-btn > svg {\n  height: " + (st.px(size / 2)) + ";\n  width: " + (st.px(size / 2)) + ";\n  position: relative;\n  top: " + (st.px(size / 4)) + ";\n  vertical-align: top;\n}\n#" + id + " .st-btn > img {\n  height: " + (st.px(size / 2)) + ";\n  width: " + (st.px(size / 2)) + ";\n  position: relative;\n  top: " + (st.px(size / 4)) + ";\n  vertical-align: top;\n}\n#" + id + " .st-btn > span {\n  " + (st.TRANSITION()) + "\n  color: #fff;\n  display: inline-block;\n  font-weight: 500;\n  letter-spacing: 0.5px;\n  min-width: " + (st.px(30 + Math.floor(size * 15 / 16))) + ";\n  opacity: 1;\n  padding: 0 6px;\n  position: relative;\n  vertical-align: top;\n}\n#" + id + ".st-justified {\n  display: flex;\n  text-align: center;\n}\n#" + id + ".st-justified .st-btn {\n  " + st.FLEX + "\n}";
    hover_css = "#" + id + " .st-btn:hover {\n  opacity: .8;\n  top: -4px;\n}";
    text_color_filter = st.getFilter(text_color);
    network_css = ((function () {
      var i, len, results;
      results = [];
      for (i = 0, len = networks.length; i < len; i++) {
        network = networks[i];
        results.push("#" + id + " .st-btn[data-network='" + network + "'] {\n  background-color: " + ((function () {
          switch (color) {
            case 'social':
              return st.COLORS[network];
            case 'black':
              return '#000';
            case 'gray':
              return '#eee';
            case 'custom':
              return background_color;
            case 'white':
              return '#fff';
            default:
              return '#fff';
          }
        })()) + "\n}\n#" + id + " .st-btn[data-network='" + network + "'] img {\n  filter: " + ((function () {
          switch (color) {
            case 'black':
              return 'invert(0%) sepia(100%) saturate(22%) hue-rotate(45deg) brightness(107%) contrast(105%)';
            case 'gray':
              return 'invert(100%) sepia(100%) saturate(22%) hue-rotate(45deg) brightness(107%) contrast(105%)';
            case 'custom':
              return text_color_filter;
            default:
              return '';
          }
        })()) + "\n}\n#" + id + " .st-btn[data-network='" + network + "'] > span {\n  color: " + ((function () {
          switch (color) {
            case 'white':
              return st.COLORS[network];
            case 'black':
              return '#fff';
            case 'gray':
              return '#000';
            case 'custom':
              return '#fff';
            case 'social':
              return '#fff';
            default:
              return '#fff';
          }
        })()) + "\n}");
      }
      return results;
    })()).join('\n');
    css = common_css;
    css += hover_css;
    css += network_css;
    st.css(css);
    html = '';
    networks = st.filterInvalidNetworks(networks, Object.keys(DOMAINS));
    if (action_enable && (action != null ? action.length : void 0) > 0 && action_pos !== 'right') {
      html += "<div class='st-" + action_pos + "'>\n  <span>" + action + "</span>\n</div>";
    }
    for (index = i = 0, len = networks.length; i < len; index = ++i) {
      network = networks[index];
      class_names = ['st-btn'];
      if (index === 0) {
        class_names.push('st-first');
      }
      if (index === networks.length - 1) {
        class_names.push('st-last');
      }
      html += "<div class='" + (class_names.join(' ')) + "' data-network='" + network + "'>\n  " + (color === 'white' ? st.ICONS_WHITE[network] : st.ICONS[network]) + "\n</div>";
    }
    if (action_enable && (action != null ? action.length : void 0) > 0 && action_pos === 'right') {
      html += "<div class='st-" + action_pos + "'>\n  <span>" + (st.capitalize(action)) + "</span>\n</div>";
    }
    $el.innerHTML = html;
    $buttons = $el.querySelectorAll('.st-btn');
    resize = function () {
      var $button, actual, available, j, k, len1, results;
      available = $el.offsetWidth;
      actual = function () {
        var $button, j, len1, width;
        width = action_enable ? 70 : 0;
        for (j = 0, len1 = $buttons.length; j < len1; j++) {
          $button = $buttons[j];
          if ($button.style.display === 'none') {
            continue;
          }
          if (alignment === 'justified') {
            width += 160;
          } else {
            width += $button.offsetWidth + spacing;
          }
        }
        return width;
      };
      for (j = 0, len1 = $buttons.length; j < len1; j++) {
        $button = $buttons[j];
        $button.style.display = 'inline-block';
      }
      results = [];
      for (index = k = $buttons.length - 1; k >= 0; index = k += -1) {
        $button = $buttons[index];
        if (actual() > available) {
          results.push($button.style.display = 'none');
        } else {
          results.push(void 0);
        }
      }
      return results;
    };
    st.addEventListener(window, 'resize', resize);
    fn = function ($button) {
      return st.addEventListener($button, 'click', function () {
        var follow_url;
        network = $button.getAttribute('data-network');
        follow_url = DOMAINS[network] + (profiles[network] || '');
        if (network === 'youtube' && profiles[network]) {
          follow_url += '?sub_confirmation=1';
        }
        if (network === 'tumblr' && profiles[network]) {
          follow_url = DOMAINS[network].replace('www', profiles[network]);
        }
        st.follow({
          follow_url: follow_url,
          network: network,
          url: url || $el.getAttribute('data-url')
        });
        return typeof onLoad === "function" ? onLoad() : void 0;
      });
    };
    for (j = 0, len1 = $buttons.length; j < len1; j++) {
      $button = $buttons[j];
      fn($button);
    }
    resize();
    if (fade_in) {
      st.addClass($el, 'st-animated');
    }
    if (fade_in) {
      st.removeClass($el, 'st-hidden');
    }
    if (typeof onLoad === "function") {
      onLoad();
    }
    return {
      $buttons: $buttons,
      $el: $el,
      id: id,
      resize: resize
    };
  };

}).call(this);

(function () {
  var load, st;

  st = window.__sharethis__;

  st.loader['inline-reaction-buttons'] = function (config) {
    var $el, $els, i, len, results;
    if (config == null) {
      config = {};
    }
    if (!config.enabled) {
      return;
    }
    if (config.id) {
      $el = document.getElementById(config.id);
      return load($el, config);
    } else {
      $els = document.querySelectorAll('.sharethis-inline-reaction-buttons');
      results = [];
      for (i = 0, len = $els.length; i < len; i++) {
        $el = $els[i];
        results.push(load($el, config));
      }
      return results;
    }
  };

  load = function ($el, config) {
    var $buttons, alignment, class_names, common_css, css, data_url, fade_in, hover_css, html, i, id, index, item, k,
      label_span, language, len, min_count, onLoad, onReact, padding, reaction, reactions, ref, ref1, resize,
      selected_reaction, size, url;
    alignment = config.alignment, id = config.id, language = config.language, min_count = config.min_count, padding = config.padding, reactions = config.reactions, size = config.size, url = config.url;
    fade_in = config.fade_in, onLoad = config.onLoad, onReact = config.onReact;
    data_url = $el.getAttribute('data-url');
    if (fade_in == null) {
      fade_in = true;
    }
    if (min_count == null) {
      min_count = 0;
    }
    if (reactions == null) {
      reactions = (function () {
        var results;
        results = [];
        for (k in st.REACTIONS) {
          results.push(k);
        }
        return results;
      })();
    }
    if (padding == null) {
      padding = 10;
    }
    if (language == null) {
      language = 'en';
    }
    if (size == null) {
      size = 48;
    }
    if (url == null) {
      url = data_url || st.href;
    }
    selected_reaction = st.storage.get("st_reaction_" + url);
    if (id == null) {
      id = "st-" + (st.uid());
    }
    $el.setAttribute('id', id);
    st.addClass($el, ["st-inline-reaction-buttons", "st-" + alignment, selected_reaction ? "st-reacted" : void 0, fade_in ? 'st-hidden' : void 0, language ? 'st-has-labels' : void 0, language !== 'en' ? "st-lang-" + language : void 0]);
    common_css = "#" + id + " {\n  " + st.FONT_FAMILY + "\n  " + (st.TRANSITION('opacity')) + "\n  direction: ltr;\n  display: block;\n  opacity: 1;\n  text-align: " + alignment + ";\n}\n#" + id + ".st-hidden {\n  opacity: " + (fade_in ? 0 : 1) + ";\n}\n#" + id + " .st-btn {\n  " + st.BORDER_BOX + "\n  " + (st.TRANSITION()) + "\n  display: inline-block;\n  font-size: " + (st.px(size / 2)) + ";\n  line-height: " + (st.px(size / 2)) + ";\n  opacity: 1;\n  padding: " + (st.px(padding)) + ";\n  position: relative;\n  text-align: center;\n  vertical-align: top;\n  white-space: nowrap;\n  width: " + (st.px(size + 2 * padding)) + ";\n}\n#" + id + " .st-btn > svg {\n  display: block;\n  height: " + (st.px(size)) + ";\n  margin: auto;\n  width: " + (st.px(size)) + ";\n  vertical-align: top;\n}\n#" + id + " .st-btn > span {\n  " + (st.TRANSITION('font-size')) + ";\n  color: #555;\n  font-size: 14px;\n  font-weight: 400;\n  letter-spacing: 0.5px;\n  vertical-align: top;\n}\n#" + id + " .st-btn .st-count.st-grow {\n  font-size: 18px;\n}\n#" + id + " .st-btn.st-hide-count .st-count {\n  opacity: 0;\n}\n#" + id + " .st-btn .st-text {\n  display: none;\n  font-weight: bold;\n  line-height: 12px;\n  white-space: normal;\n  word-break: break-all;\n}\n#" + id + ".st-justified {\n  display: flex;\n  text-align: center;\n}\n#" + id + ".st-justified .st-btn {\n  " + st.FLEX + "\n}\n#" + id + " .st-btn.st-selected {\n  " + (st.TRANSFORM("scale(1.2)")) + "\n}\n#" + id + ".st-reacted .st-btn:not(.st-selected) {\n  filter: grayscale(100%);\n}";
    hover_css = "#" + id + ":not(.st-reacted) .st-btn:hover {\n  " + (st.TRANSFORM("scale(1.2)")) + "\n  cursor: pointer;\n}\n#" + id + ":not(.st-reacted) .st-btn:active {\n  " + (st.TRANSFORM("scale(1.4)")) + "\n}\n#" + id + ".st-has-labels:not(.st-reacted) .st-btn:hover .st-count {\n  display: none;\n}\n#" + id + ".st-has-labels:not(.st-reacted) .st-btn:hover .st-text {\n  display: block;\n}\n#" + id + ".st-has-labels:not(.st-reacted) .st-btn:hover span {\n  font-size: 10px;\n}";
    css = common_css;
    if (!st.mobile) {
      css += hover_css;
    }
    st.css(css);
    html = '';
    for (index = i = 0, len = reactions.length; i < len; index = ++i) {
      reaction = reactions[index];
      if (!st.REACTIONS[reaction]) {
        continue;
      }
      item = st.REACTIONS[reaction];
      class_names = ['st-btn'];
      if (reaction === selected_reaction) {
        class_names.push('st-selected');
      }
      if (index === 0) {
        class_names.push('st-first');
      }
      if (index === reactions.length - 1) {
        class_names.push('st-last');
      }
      if (language) {
        label_span = "<span class=\"st-text\">\n  " + ((ref = st.i18n[item.label]) != null ? (ref1 = ref[language]) != null ? ref1.toUpperCase() : void 0 : void 0) + "\n</span>";
      } else {
        label_span = '';
      }
      html += "<div class='" + (class_names.join(' ')) + "' data-reaction='" + reaction + "'>\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    viewBox=\"0 0 64 64\"\n    enable-background=\"new 0 0 64 64\"\n  >\n    " + item.icon + "\n  </svg>\n  <span class=\"st-count\"></span>\n  " + label_span + "\n</div>";
    }
    $el.innerHTML = html;
    $buttons = $el.querySelectorAll('.st-btn');
    resize = function () {
      var $button, actual, available, j, len1, results, shrink_by;
      available = $el.offsetWidth;
      actual = function () {
        var $button, j, len1, width;
        width = 0;
        for (j = 0, len1 = $buttons.length; j < len1; j++) {
          $button = $buttons[j];
          width += size + 2 * padding;
        }
        return width;
      };
      if (actual() > available) {
        shrink_by = available / actual();
        results = [];
        for (j = 0, len1 = $buttons.length; j < len1; j++) {
          $button = $buttons[j];
          $button.style.padding = st.px(padding * shrink_by);
          $button.style.width = st.px((size + 2 * padding) * shrink_by);
          $button.querySelector('svg').style.width = st.px(size * shrink_by);
          results.push($button.querySelector('svg').style.height = st.px(size * shrink_by));
        }
        return results;
      }
    };
    return st.loadCounts({
      url: url
    }, function (counts) {
      var $button, fn, j, l, label, len1, len2, ref2, ref3, value;
      for (j = 0, len1 = $buttons.length; j < len1; j++) {
        $button = $buttons[j];
        reaction = $button.getAttribute('data-reaction');
        ref2 = counts[reaction] || {}, label = ref2.label, value = ref2.value;
        if ((ref3 = $button.querySelector('.st-count')) != null) {
          ref3.innerHTML = label;
        }
        if (label && value >= min_count) {
          st.removeClass($button, 'st-hide-count');
        } else {
          st.addClass($button, 'st-hide-count');
        }
      }
      resize();
      if (fade_in) {
        st.removeClass($el, 'st-hidden');
      }
      st.addEventListener(window, 'resize', resize);
      fn = function ($button) {
        return st.addEventListener($button, 'click', function () {
          if (st.hasClass($el, 'st-reacted')) {
            return;
          }
          reaction = $button.getAttribute('data-reaction');
          st.addClass($el, 'st-reacted');
          st.addClass($button, 'st-selected');
          st.react({
            reaction: reaction,
            url: url
          });
          st.inc($button.querySelector('.st-count'));
          st.storage.set("st_reaction_" + url, reaction);
          return typeof onReact === "function" ? onReact(reaction) : void 0;
        });
      };
      for (l = 0, len2 = $buttons.length; l < len2; l++) {
        $button = $buttons[l];
        fn($button);
      }
      return typeof onLoad === "function" ? onLoad() : void 0;
    });
  };

}).call(this);

(function () {
  var load, st;

  st = window.__sharethis__;

  st.loader['inline-share-buttons'] = function (config) {
    var $el, $els, i, id, len, loadFn, ref, results;
    if (config == null) {
      config = {};
    }
    if (!config.enabled) {
      return;
    }
    loadFn = load;
    if (config.is_ssb) {
      loadFn = st.loadSsb;
    }
    if (config.id) {
      $el = document.getElementById(config.id);
      if ($el) {
        return loadFn($el, config, load);
      }
    } else if (config.container) {
      if (typeof config.container === 'string') {
        config.container = document.getElementById(config.container);
      }
      ref = st.newElement(config.container), $el = ref.$el, id = ref.id;
      config.id = id;
      if ($el) {
        return loadFn($el, config, load);
      }
    } else {
      $els = document.querySelectorAll('.sharethis-inline-share-buttons');
      results = [];
      for (i = 0, len = $els.length; i < len; i++) {
        $el = $els[i];
        results.push(loadFn($el, config, load));
      }
      return results;
    }
  };

  load = function ($el, config) {
    var $button, $buttons, $total, $total_label, alignment, alignment_opposite, background_color, class_names, color,
      common_css, css, description, fade_in, fn, font_size, hover_css, html, i, id, image, index, j, k, label,
      label_span, labels, language, len, len1, len2, message, min_count, mobile_css, modify, network, network_css,
      networks, onLoad, padding, preview, radius, ref, resize, show_mobile_buttons, show_total, size, spacing, subject,
      text_color, text_color_filter, title, url, use_native_counts, username;
    color = config.color, fade_in = config.fade_in, onLoad = config.onLoad, alignment = config.alignment, font_size = config.font_size, language = config.language, padding = config.padding, radius = config.radius, size = config.size, spacing = config.spacing, id = config.id, labels = config.labels, min_count = config.min_count, networks = config.networks, show_total = config.show_total, use_native_counts = config.use_native_counts, show_mobile_buttons = config.show_mobile_buttons, url = config.url, title = config.title, image = config.image, description = config.description, username = config.username, message = config.message, subject = config.subject, text_color = config.text_color, background_color = config.background_color, preview = config.preview;
    alignment_opposite = alignment === 'left' ? 'right' : 'left';
    if (alignment == null) {
      alignment = 'left';
    }
    if (background_color == null) {
      background_color = '#B581A3';
    }
    if (color == null) {
      color = 'social';
    }
    if (fade_in == null) {
      fade_in = true;
    }
    if (font_size == null) {
      font_size = 12;
    }
    if (text_color == null) {
      text_color = '#fff';
    }
    if (language == null) {
      language = 'en';
    }
    if (min_count == null) {
      min_count = 0;
    }
    if (networks == null) {
      networks = ['facebook', 'twitter', 'pinterest', 'email', 'sharethis'];
    }
    if (padding == null) {
      padding = 10;
    }
    if (radius == null) {
      radius = 0;
    }
    if (show_mobile_buttons == null) {
      show_mobile_buttons = st.mobile;
    }
    if (size == null) {
      size = 40;
    }
    if (spacing == null) {
      spacing = 8;
    }
    if (subject == null) {
      subject = st.i18n['subjects'][language];
    }
    if (use_native_counts == null) {
      use_native_counts = true;
    }
    if (preview == null) {
      preview = false;
    }
    if ((typeof Shopify !== "undefined" && Shopify !== null) && (Shopify.designMode != null)) {
      preview = false;
    }
    if (id == null) {
      id = "st-" + (st.uid());
    }
    $el.setAttribute('id', id);
    st.addClass($el, ["st-" + alignment, language !== 'en' ? "st-lang-" + language : void 0, labels === 'counts' || labels === 'cta' ? 'st-has-labels' : void 0, fade_in ? 'st-hidden' : void 0, true === preview ? 'st-preview' : void 0, 'st-inline-share-buttons']);
    common_css = "#" + id + " {\n  " + st.FONT_FAMILY + ";\n  direction: ltr;\n  display: block;\n  opacity: 1;\n  text-align: " + alignment + ";\n  z-index: 94034;\n}\n#" + id + ".st-animated {\n  " + (st.TRANSITION('opacity')) + "\n}\n#" + id + ".st-hidden {\n  opacity: " + (fade_in ? 0 : 1) + ";\n}\n\n#" + id + ".st-preview {\n  display: none!important;\n  opacity: 0!important;\n}\n#" + id + ".st-hide {\n  display: none;\n}\n#" + id + " .st-btn {\n  " + st.BORDER_BOX + "\n  " + (st.TRANSITION(['opacity', 'top'])) + "\n  " + (st.BORDER_RADIUS(radius)) + "\n  border: " + (color === 'white' ? 'solid 1px #ccc' : 'none') + ";\n  cursor: pointer;\n  display: inline-block;\n  font-size: " + (st.px(font_size)) + ";\n  height: " + (st.px(size)) + ";\n  line-height: " + (st.px(size)) + ";\n  margin-right: " + (spacing ? st.px(spacing) : 0) + ";\n  padding: 0 " + (st.px(padding)) + ";\n  position: relative;\n  text-align: center;\n  top: 0;\n  vertical-align: top;\n  white-space: nowrap;\n}\n#" + id + " .st-btn:last-child {\n  margin-right: 0;\n}\n#" + id + " .st-btn > svg {\n  height: " + (st.px(size / 2)) + ";\n  width: " + (st.px(size / 2)) + ";\n  position: relative;\n  top: " + (st.px(size / 4)) + ";\n  vertical-align: top;\n}\n#" + id + " .st-btn > img {\n  display: inline-block;\n  height: " + (st.px(size / 2)) + ";\n  width: " + (st.px(size / 2)) + ";\n  position: relative;\n  top: " + (st.px(size / 4)) + ";\n  vertical-align: top;\n}\n#" + id + " .st-btn > span {\n  " + (st.TRANSITION()) + "\n  color: #fff;\n  display: inline-block;\n  font-weight: 500;\n  letter-spacing: 0.5px;\n  min-width: " + (st.px(30 + Math.floor(size * 15 / 16))) + ";\n  opacity: 1;\n  padding: 0 6px;\n  position: relative;\n  vertical-align: top;\n}\n#" + id + ".st-has-labels .st-btn {\n  min-width: " + (st.px(60 + Math.floor(size * 15 / 8))) + ";\n}\n#" + id + ".st-has-labels .st-btn.st-remove-label {\n  min-width: 50px;\n}\n#" + id + ".st-has-labels .st-btn.st-remove-label > span {\n  display: none;\n}\n#" + id + ".st-has-labels .st-btn.st-hide-label > span {\n  display: none;\n}\n#" + id + " .st-total {\n  color: #555;\n  display: inline-block;\n  font-weight: 500;\n  line-height: " + (st.px(.375 * size)) + ";\n  margin-right: 0;\n  max-width: 80px;\n  padding: 4px 8px;\n  text-align: center;\n}\n#" + id + " .st-total.st-hidden {\n  display: none;\n}\n#" + id + " .st-total > span {\n  font-size: " + (st.px(.5 * size)) + ";\n  line-height: " + (st.px(.55 * size)) + ";\n  display: block;\n  padding: 0;\n}\n#" + id + " .st-total > span.st-shares {\n  font-size: " + (st.px(.3 * size)) + ";\n  line-height: " + (st.px(.3 * size)) + ";\n}\n#" + id + ".st-justified {\n  display: flex;\n  text-align: center;\n}\n#" + id + ".st-justified .st-btn {\n  " + st.FLEX + "\n}";
    hover_css = "#" + id + " .st-btn:hover {\n  opacity: .8;\n  top: -4px;\n}";
    mobile_css = "#" + id + " {\n  bottom: 0;";
    text_color_filter = st.getFilter(text_color);
    network_css = ((function () {
      var i, len, results;
      results = [];
      for (i = 0, len = networks.length; i < len; i++) {
        network = networks[i];
        results.push("#" + id + " .st-btn[data-network='" + network + "'] {\n  background-color: " + ((function () {
          switch (color) {
            case 'social':
              return st.COLORS[network];
            case 'black':
              return '#000';
            case 'gray':
              return '#eee';
            case 'custom':
              return background_color;
            case 'white':
              return '#fff';
            default:
              return '#fff';
          }
        })()) + "\n}\n#" + id + " .st-btn[data-network='" + network + "'] img {\n  filter: " + ((function () {
          switch (color) {
            case 'black':
              return 'invert(0%) sepia(100%) saturate(22%) hue-rotate(45deg) brightness(107%) contrast(105%)';
            case 'gray':
              return 'invert(100%) sepia(100%) saturate(22%) hue-rotate(45deg) brightness(107%) contrast(105%)';
            case 'custom':
              return text_color_filter;
            default:
              return '';
          }
        })()) + "\n}\n#" + id + " .st-btn[data-network='" + network + "'] > span {\n  color: " + ((function () {
          switch (color) {
            case 'white':
              return st.COLORS[network];
            case 'black':
              return '#fff';
            case 'gray':
              return '#000';
            case 'custom':
              return text_color;
            case 'social':
              return '#fff';
            default:
              return '#fff';
          }
        })()) + "\n}");
      }
      return results;
    })()).join('\n');
    network_css += "#" + id + " .st-btn[data-network='snapchat'] > span {\n  color: " + (color === 'black' ? '#fff' : '#333') + "};\n}";
    css = common_css;
    if (!st.mobile) {
      css += hover_css;
    }
    css += network_css;
    st.css(css);
    html = '';
    networks = st.filterInvalidNetworks(networks);
    if (!show_mobile_buttons) {
      ref = ['sms'];
      for (i = 0, len = ref.length; i < len; i++) {
        network = ref[i];
        index = networks.indexOf(network);
        if (index > -1) {
          networks.splice(index, 1);
        }
      }
    }
    if (show_total) {
      html += "<div class='st-total st-hidden'>\n  <span class='st-label'></span>\n  <span class='st-shares'>\n    " + (st.capitalize(st.i18n['shares'][language])) + "\n  </span>\n</div>";
    }
    for (index = j = 0, len1 = networks.length; j < len1; index = ++j) {
      network = networks[index];
      class_names = ['st-btn'];
      if (index === 0) {
        class_names.push('st-first');
      }
      if (index === networks.length - 1) {
        class_names.push('st-last');
      }
      label = st.getShareLabel(network, language);
      if (labels !== 'cta') {
        label = '';
      }
      label_span = "<span class='st-label'>" + label + "</span>";
      html += "<div class='" + (class_names.join(' ')) + "' data-network='" + network + "'>\n  " + (color === 'white' ? st.ICONS_WHITE[network] : st.ICONS[network]) + "\n  " + (labels === 'counts' || labels === 'cta' ? label_span : '') + "\n</div>";
    }
    $el.innerHTML = html;
    $buttons = $el.querySelectorAll('.st-btn');
    $total = $el.querySelector('.st-total');
    $total_label = $el.querySelector('.st-total .st-label');
    modify = function (key, value) {
      if (key === 'url') {
        url = value;
      }
      if (key === 'image') {
        return image = value;
      }
    };
    resize = function () {
      var $button, actual, available, k, l, len2, m, results;
      available = $el.offsetWidth;
      actual = function () {
        var $button, k, len2, width;
        width = 0;
        if (show_total) {
          width += $total.offsetWidth;
        }
        for (k = 0, len2 = $buttons.length; k < len2; k++) {
          $button = $buttons[k];
          if ($button.style.display === 'none') {
            continue;
          }
          if (alignment === 'justified') {
            if (st.hasClass($button, 'st-remove-label')) {
              width += 65;
            } else {
              width += 160;
            }
          } else {
            width += $button.offsetWidth + spacing;
          }
        }
        return width;
      };
      for (k = 0, len2 = $buttons.length; k < len2; k++) {
        $button = $buttons[k];
        $button.style.display = 'inline-block';
        st.removeClass($button, 'st-remove-label');
      }
      for (index = l = $buttons.length - 1; l >= 0; index = l += -1) {
        $button = $buttons[index];
        if (actual() > available) {
          st.addClass($button, 'st-remove-label');
        }
      }
      results = [];
      for (index = m = $buttons.length - 1; m >= 0; index = m += -1) {
        $button = $buttons[index];
        if ($button.getAttribute('data-network') === 'sharethis') {
          continue;
        }
        if (actual() > available) {
          results.push($button.style.display = 'none');
        } else {
          results.push(void 0);
        }
      }
      return results;
    };
    st.addEventListener(window, 'resize', resize);
    fn = function ($button) {
      return st.addEventListener($button, 'click', function () {
        return st.share({
          channel_is_ssb: config.is_ssb,
          channels_displayed: JSON.stringify(config.networks),
          count_url: $el.getAttribute('data-count-url'),
          description: description || $el.getAttribute('data-description'),
          image: image || $el.getAttribute('data-image'),
          message: message || ($el != null ? $el.getAttribute('data-message') : void 0),
          network: $button.getAttribute('data-network'),
          share_url: $el.getAttribute('data-share-url'),
          short_url: $el.getAttribute('data-short-url'),
          subject: subject || $el.getAttribute('data-email-subject'),
          title: title || ($el != null ? $el.getAttribute('data-title') : void 0),
          url: url || $el.getAttribute('data-url'),
          username: username || $el.getAttribute('data-username')
        });
      });
    };
    for (k = 0, len2 = $buttons.length; k < len2; k++) {
      $button = $buttons[k];
      fn($button);
    }
    if (show_total || labels === 'counts') {
      st.loadCounts({
        url: url || ($el.getAttribute('data-count-url')) || ($el.getAttribute('data-url')) || st.href
      }, function (counts) {
        var l, len3, ref1, ref2, ref3, ref4, value;
        if (show_total) {
          if (((ref1 = counts['total']) != null ? ref1.value : void 0) > min_count) {
            $total_label.innerHTML = ((ref2 = counts['total']) != null ? ref2.label : void 0) || '';
            st.removeClass($total, 'st-hidden');
          } else {
            st.addClass($total, 'st-hidden');
          }
        }
        if (labels === 'counts') {
          for (l = 0, len3 = $buttons.length; l < len3; l++) {
            $button = $buttons[l];
            network = $button.getAttribute('data-network');
            ref3 = counts[network] || {}, label = ref3.label, value = ref3.value;
            if (label && value > min_count) {
              if ((ref4 = $button.querySelector('.st-label')) != null) {
                ref4.innerHTML = label;
              }
              st.removeClass($button, 'st-hide-label');
            } else {
              st.addClass($button, 'st-hide-label');
            }
          }
        }
        resize();
        if (fade_in) {
          st.addClass($el, 'st-animated');
        }
        if (fade_in) {
          st.removeClass($el, 'st-hidden');
        }
        return typeof onLoad === "function" ? onLoad() : void 0;
      });
    } else {
      resize();
      if (fade_in) {
        st.addClass($el, 'st-animated');
      }
      if (fade_in) {
        st.removeClass($el, 'st-hidden');
      }
      if (typeof onLoad === "function") {
        onLoad();
      }
    }
    return {
      $buttons: $buttons,
      $el: $el,
      id: id,
      modify: modify,
      resize: resize
    };
  };

}).call(this);


(function () {
  var st;

  st = window.__sharethis__;

  st.loader['powr-social-feed'] = function (config) {
    if (config == null) {
      config = {};
    }
    if (!config.enabled) {
      return;
    }
    return st.js("https://platform-api.sharethis.com/powr.js?platform=sharethis");
  };

}).call(this);

(function () {
  var st;

  st = window.__sharethis__;

  st.loader['powr-form-builder'] = function (config) {
    if (config == null) {
      config = {};
    }
    if (!config.enabled) {
      return;
    }
    return st.js("https://platform-api.sharethis.com/powr.js?platform=sharethis");
  };

}).call(this);

(function () {
  var st;

  st = window.__sharethis__;

  st.loader['powr-popup'] = function (config) {
    if (config == null) {
      config = {};
    }
    if (!config.enabled) {
      return;
    }
    return st.js("https://platform-api.sharethis.com/powr.js?platform=sharethis");
  };

}).call(this);


/*
 * Loader for privacy-policy-generator
 * To update, please refer to `src/functions/privacy-policy-generator/README.md`
 */

(function () {
  var st;

  st = window.__sharethis__;

  st.loader['privacy-policy-generator'] = function (config) {
    if (config == null) {
      config = {};
    }
    if (!config.enabled) {
      return;
    }
    return st.js("https://platform-api.sharethis.com/ppg.js");
  };

}).call(this);


(function () {
  var load, st,
    indexOf = [].indexOf || function (item) {
      for (var i = 0, l = this.length; i < l; i++) {
        if (i in this && this[i] === item) return i;
      }
      return -1;
    };

  st = window.__sharethis__;

  st.loader['sticky-share-buttons'] = function (config) {
    var $el, $els, i, id, len, loadFn, ref, ref1, results;
    if (config == null) {
      config = {};
    }
    if (!config.enabled) {
      return;
    }
    loadFn = load;
    if (config.is_ssb) {
      loadFn = st.loadSsb;
    }
    if (config.id) {
      $el = document.getElementById(config.id);
      if ($el) {
        return loadFn($el, config, load);
      }
    } else if (config.container) {
      if (typeof config.container === 'string') {
        config.container = document.getElementById(config.container);
      }
      ref = st.newElement(config.container), $el = ref.$el, id = ref.id;
      config.id = id;
      if ($el) {
        return loadFn($el, config, load);
      }
    } else {
      $els = document.querySelectorAll('.sharethis-sticky-share-buttons');
      if ($els.length === 0) {
        ref1 = st.newElement(), $el = ref1.$el, id = ref1.id;
        return loadFn($el, config, load);
      } else {
        results = [];
        for (i = 0, len = $els.length; i < len; i++) {
          $el = $els[i];
          results.push(loadFn($el, config, load));
        }
        return results;
      }
    }
  };

  load = function ($el, config) {
    var $button, $buttons, $toggle, $total, $total_label, alignment, alignment_opposite, background_color, class_names,
      color, common_css, container, css, description, fn, font_size, hide_desktop, hover_css, html, i, id, image, index,
      j, k, label, label_span, labels, language, len, len1, len2, message, min_count, mobile_breakpoint, mobile_css,
      network, network_css, networks, onLoad, padding, preview, radius, ref, resize, responsive_css, scrollbar_width,
      show_mobile, show_mobile_buttons, show_toggle, show_total, size, slide_in, spacing, subject, text_color,
      text_color_filter, title, top, url, use_native_counts, username;
    onLoad = config.onLoad, alignment = config.alignment, color = config.color, container = config.container, font_size = config.font_size, hide_desktop = config.hide_desktop, padding = config.padding, radius = config.radius, size = config.size, spacing = config.spacing, id = config.id, labels = config.labels, language = config.language, min_count = config.min_count, networks = config.networks, show_toggle = config.show_toggle, show_total = config.show_total, mobile_breakpoint = config.mobile_breakpoint, show_mobile = config.show_mobile, slide_in = config.slide_in, top = config.top, use_native_counts = config.use_native_counts, show_mobile_buttons = config.show_mobile_buttons, url = config.url, title = config.title, image = config.image, description = config.description, username = config.username, message = config.message, subject = config.subject, text_color = config.text_color, background_color = config.background_color, preview = config.preview;
    alignment_opposite = alignment === 'left' ? 'right' : 'left';
    if (alignment == null) {
      alignment = 'left';
    }
    if (background_color == null) {
      background_color = '#B581A3';
    }
    if (color == null) {
      color = 'social';
    }
    if (hide_desktop == null) {
      hide_desktop = false;
    }
    if (text_color == null) {
      text_color = '#fff';
    }
    if (labels == null) {
      labels = 'counts';
    }
    if (language == null) {
      language = 'en';
    }
    if (min_count == null) {
      min_count = 0;
    }
    if (mobile_breakpoint == null) {
      mobile_breakpoint = 0;
    }
    if (networks == null) {
      networks = ['facebook', 'twitter', 'pinterest', 'email', 'sharethis', 'sms'];
    }
    if (padding == null) {
      padding = 12;
    }
    if (radius == null) {
      radius = 0;
    }
    if (show_mobile == null) {
      show_mobile = false;
    }
    if (show_mobile_buttons == null) {
      show_mobile_buttons = st.mobile;
    }
    if (show_toggle == null) {
      show_toggle = true;
    }
    if (show_total == null) {
      show_total = false;
    }
    if (size == null) {
      size = 48;
    }
    if (slide_in == null) {
      slide_in = true;
    }
    if (subject == null) {
      subject = st.i18n['subjects'][language];
    }
    if (top == null) {
      top = 100;
    }
    if (use_native_counts == null) {
      use_native_counts = true;
    }
    if (preview == null) {
      preview = false;
    }
    if ((typeof Shopify !== "undefined" && Shopify !== null) && (Shopify.designMode != null)) {
      preview = false;
    }
    if (id == null) {
      id = "st-" + (st.uid());
    }
    $el.setAttribute('id', id);
    scrollbar_width = alignment === 'right' ? st.getScrollbarWidth() : 0;
    scrollbar_width = 0;
    st.addClass($el, ['st-sticky-share-buttons', "st-" + alignment, show_toggle ? 'st-toggleable' : void 0, labels === 'counts' || labels === 'cta' ? 'st-has-labels' : void 0, show_total ? 'st-show-total' : void 0, slide_in ? 'st-hidden' : void 0, language !== 'en' ? "st-lang-" + language : void 0, true === preview ? 'st-preview' : void 0]);
    common_css = "#" + id + " {\n  " + st.FONT_FAMILY + ";\n  " + (st.TRANSITION()) + "\n  backface-visibility: hidden;\n  display: " + (!hide_desktop ? 'block' : 'none') + ";\n  position: fixed;\n  opacity: 1;\n  text-align: left;\n  top: " + (st.px(top)) + ";\n  z-index: 94034;\n}\n#" + id + ".st-" + alignment + " {\n  " + alignment + ": " + (st.px(scrollbar_width)) + ";\n}\n#" + id + ".st-hidden.st-" + alignment + " {\n  " + alignment + ": -" + (st.px(size)) + ";\n}\n#" + id + ".st-hidden {\n  width: " + (st.px(2 * size)) + ";\n}\n#" + id + ".st-preview {\n  display: none!important;\n  opacity: 0!important;\n}\n#" + id + " > div {\n  clear: " + alignment + ";\n  float: " + alignment + ";\n}\n#" + id + " .st-btn {\n  " + st.BORDER_BOX + "\n  " + (st.TRANSITION()) + "\n  border: " + (color === 'white' ? 'solid 0.5px #ccc' : 'none') + ";\n  cursor: pointer;\n  display: inline-block;\n  font-size: " + (st.px(font_size)) + ";\n  height: " + (st.px(size)) + ";\n  line-height: " + (st.px(size / 2)) + ";\n  margin-bottom: " + (spacing ? st.px(spacing) : 0) + ";\n  opacity: 1;\n  overflow: hidden;\n  padding: " + (st.px(padding)) + ";\n  position: relative;\n  text-align: left;\n  top: 0;\n  vertical-align: top;\n  white-space: nowrap;\n  width: " + (st.px(size)) + ";\n}\n#" + id + " .st-btn.st-first {\n  border-top: " + (color === 'white' ? 'solid 1px #ccc' : 'none') + ";\n  border-top-" + alignment_opposite + "-radius: " + (st.px(radius)) + ";\n}\n#" + id + " .st-btn.st-last {\n  border-bottom: " + (color === 'white' ? 'solid 1px #ccc' : 'none') + ";\n  border-bottom-" + alignment_opposite + "-radius: " + (st.px(radius)) + ";\n}\n#" + id + " .st-btn > svg {\n  " + (st.TRANSITION()) + "\n  height: " + (st.px(size / 2)) + ";\n  margin-left: 0;\n  vertical-align: top;\n  width: " + (st.px(size / 2)) + ";\n}\n#" + id + " .st-btn > img {\n  " + (st.TRANSITION()) + "\n  height: " + (st.px(size / 2)) + ";\n  margin-left: 0;\n  vertical-align: top;\n  width: " + (st.px(size / 2)) + ";\n}\n#" + id + " .st-btn > span {\n  " + (st.TRANSITION()) + "\n  color: #fff;\n  display: inline-block;\n  font-weight: 500;\n  left: -35px;\n  letter-spacing: 0.5px;\n  opacity: 0;\n  padding: 0 6px;\n  position: relative;\n  vertical-align: top;\n  filter: alpha(opacity=0);\n}\n#" + id + " .st-btn.st-hide-label > span {\n  display: none !important;\n}\n#" + id + " .st-total {\n  " + (st.TRANSITION()) + "\n  background: #fff;\n  color: #555;\n  display: inline-block;\n  font-weight: 500;\n  line-height: " + (st.px(.375 * size)) + ";\n  margin-right: 0;\n  min-height: 34px;\n  max-width: 80px;\n  opacity: 1;\n  padding: 4px 0;\n  text-align: center;\n  width: " + (st.px(size)) + ";\n}\n#" + id + " .st-total.st-hidden {\n  display: none;\n}\n#" + id + " .st-total > span {\n  display: block;\n  font-size: " + (st.px(.38 * size)) + ";\n  line-height: " + (st.px(.45 * size)) + ";\n  padding: 0;\n}\n#" + id + " .st-total > span.st-shares {\n  font-size: " + (st.px(.23 * size)) + ";\n  line-height: " + (st.px(.23 * size)) + ";\n}\n#" + id + " .st-toggle {\n  " + alignment + ": -" + (st.px(size + scrollbar_width)) + ";\n  " + (st.TRANSITION()) + "\n  background: #ccc;\n  border-bottom-" + alignment_opposite + "-radius: " + (st.px(radius)) + ";\n  color: white;\n  cursor: pointer;\n  font-size: " + (st.px(.5 * size)) + ";\n  line-height: " + (st.px(.5 * size)) + ";\n  position: relative;\n  text-align: center;\n  width: " + (st.px(size)) + ";\n}\n#" + id + ".st-hidden .st-toggle {\n  border-top-" + alignment_opposite + "-radius: " + (st.px(radius)) + ";\n}\n#" + id + ".st-" + alignment + " .st-toggle .st-" + alignment + " {\n  display: inline-block;\n}\n#" + id + ".st-" + alignment + ".st-hidden .st-toggle .st-" + alignment + " {\n  display: none;\n}\n#" + id + ".st-" + alignment + " .st-toggle .st-" + alignment_opposite + " {\n  display: none;\n}\n#" + id + ".st-" + alignment + ".st-hidden .st-toggle .st-" + alignment_opposite + " {\n  display: inline-block;\n}";
    mobile_css = "#" + id + " {\n  bottom: 0;\n  display: " + (show_mobile ? 'flex' : 'none') + ";\n  left: 0;\n  right: 0;\n  top: auto;\n  width: 100%;\n}\n#" + id + ".st-hidden {\n  bottom: -" + (st.px(size)) + ";\n  width: 100%;\n}\n#" + id + ".st-hidden.st-left {\n  left: 0;\n}\n#" + id + ".st-hidden.st-right {\n  right: 0;\n}\n#" + id + " > div {\n  -moz-flex: 1;\n  -ms-flex: 1;\n  -webkit-flex: 1;\n  clear: none;\n  flex: 1;\n  float: none;\n}\n#" + id + " .st-total {\n  background: #fff;\n  padding: 6px 8px;\n}\n#" + id + " .st-btn {\n  " + (st.BORDER_RADIUS('0 !important')) + "\n  text-align: center;\n  width: auto;\n}\n#" + id + " .st-btn > span {\n  display: none;\n}\n#" + id + " .st-toggle {\n  display: none;\n}";
    if (show_mobile && !document.body.style.paddingBottom) {
      mobile_css += "body { padding-bottom: 48px; }";
    }
    responsive_css = "@media (max-width: " + (st.px(mobile_breakpoint)) + ") {\n  " + mobile_css + "\n}";
    hover_css = "#" + id + ":hover .st-toggle {\n  " + alignment + ": 0;\n}\n#" + id + ".st-hidden:hover .st-toggle {\n  " + alignment + ": " + (st.px(size)) + ";\n}\n#" + id + ".st-toggleable:hover .st-btn.st-last {\n  border-bottom-" + alignment_opposite + "-radius: 0;\n}\n#" + id + ".st-toggleable:hover .st-btn.st-last:hover {\n  border-bottom-" + alignment_opposite + "-radius: " + (st.px(radius)) + ";\n}\n#" + id + " .st-btn:hover {\n  border-bottom-" + alignment_opposite + "-radius: " + (st.px(radius)) + ";\n  border-top-" + alignment_opposite + "-radius: " + (st.px(radius)) + ";\n}\n#" + id + ".st-has-labels .st-btn:hover {\n  width: " + (st.px(st.i18n['sticky-width'][language])) + ";\n}\n#" + id + ":not(.st-has-labels) .st-btn:hover {\n  width: " + (st.px(1.3 * size)) + ";\n}\n#" + id + " .st-btn.st-hide-label:hover {\n  width: " + (st.px(1.3 * size)) + ";\n}\n#" + id + " .st-btn:hover > svg {\n  margin-left: 5px;\n}\n#" + id + " .st-btn:hover > img {\n  margin-left: 5px;\n}\n#" + id + " .st-btn:hover > span {\n  opacity: 1;\n  display: inline-block;\n  left: 0;\n  filter: alpha(opacity=100);\n}\n@media (max-width: " + (st.px(mobile_breakpoint)) + ") {\n  #" + id + " .st-btn:hover > svg {\n    margin-left: 0;\n  }\n  #" + id + " .st-btn:hover > span {\n    display: none;\n  }\n}";
    text_color_filter = st.getFilter(text_color);
    network_css = ((function () {
      var i, len, results;
      results = [];
      for (i = 0, len = networks.length; i < len; i++) {
        network = networks[i];
        results.push("#" + id + " .st-btn[data-network='" + network + "'] {\n  background-color: " + ((function () {
          switch (color) {
            case 'social':
              return st.COLORS[network];
            case 'black':
              return '#000';
            case 'gray':
              return '#eee';
            case 'custom':
              return background_color;
            case 'white':
              return '#fff';
            default:
              return '#fff';
          }
        })()) + "\n}\n#" + id + " .st-btn[data-network='" + network + "'] img {\n  filter: " + ((function () {
          switch (color) {
            case 'black':
              return 'invert(0%) sepia(100%) saturate(22%) hue-rotate(45deg) brightness(107%) contrast(105%)';
            case 'gray':
              return 'invert(100%) sepia(100%) saturate(22%) hue-rotate(45deg) brightness(107%) contrast(105%)';
            case 'custom':
              return text_color_filter;
            default:
              return '';
          }
        })()) + "\n}\n#" + id + " .st-btn[data-network='" + network + "'] > span {\n  color: " + ((function () {
          switch (color) {
            case 'white':
              return st.COLORS[network];
            case 'black':
              return '#fff';
            case 'gray':
              return '#000';
            case 'custom':
              return text_color;
            case 'social':
              return '#fff';
            default:
              return '#fff';
          }
        })()) + "\n}");
      }
      return results;
    })()).join('\n');
    network_css += "#" + id + " .st-btn[data-network='snapchat'] > span {\n  color: " + (color === 'black' ? '#fff' : '#333') + "};\n}";
    network_css += "#" + id + " .st-btn[data-network='copy']:hover {\n  width: max-content;\n}";
    if (network === 'blm') {
      network_css += "#" + id + " .st-btn[data-network='blm']:hover {\n  width: 165px;\n}";
    }
    css = common_css;
    if (!st.mobile) {
      css += hover_css;
    }
    if (!st.mobile) {
      css += responsive_css;
    }
    if (st.mobile) {
      css += mobile_css;
    }
    css += network_css;
    st.css(css);
    if (!show_mobile_buttons) {
      ref = ['sms'];
      for (i = 0, len = ref.length; i < len; i++) {
        network = ref[i];
        index = networks.indexOf(network);
        if (index > -1) {
          networks.splice(index, 1);
        }
      }
    }
    html = '';
    networks = st.filterInvalidNetworks(networks);
    if (show_total) {
      html += "<div class='st-total st-hidden'>\n  <span class='st-label'></span>\n  <span class='st-shares'>\n    " + (st.capitalize(st.i18n['shares'][language])) + "\n  </span>\n</div>";
    }
    for (index = j = 0, len1 = networks.length; j < len1; index = ++j) {
      network = networks[index];
      class_names = ['st-btn'];
      if (index === 0) {
        class_names.push('st-first');
      }
      if (index === networks.length - 1) {
        class_names.push('st-last');
      }
      label = st.getShareLabel(network, language);
      if (labels !== 'cta') {
        label = '';
      }
      label_span = "<span class='st-label'>" + label + "</span>";
      html += "<div class='" + (class_names.join(' ')) + "' data-network='" + network + "'>\n  " + (color === 'white' ? st.ICONS_WHITE[network] : st.ICONS[network]) + "\n  " + (labels === 'counts' || labels === 'cta' ? label_span : '') + "\n</div>";
    }
    if (show_toggle) {
      html += "<div class=\"st-toggle\">\n  <div class=\"st-left\">\n    " + st.ICONS['arrow_left'] + "\n  </div>\n  <div class=\"st-right\">\n    " + st.ICONS['arrow_right'] + "\n  </div>\n</div>";
    }
    $el.innerHTML = html;
    $buttons = $el.querySelectorAll('.st-btn');
    $toggle = $el.querySelector('.st-toggle');
    $total = $el.querySelector('.st-total');
    $total_label = $el.querySelector('.st-total .st-label');
    st.addEventListener($toggle, 'click', function () {
      return st.toggleClass($el, 'st-hidden');
    });
    resize = function () {
      var $button, k, l, len2, len3, max, ref1, results;
      max = 100;
      if (st.mobile || window.innerWidth < mobile_breakpoint) {
        max = 6;
      }
      if (show_total) {
        max--;
      }
      if (indexOf.call(networks, 'sharethis') >= 0) {
        max--;
      }
      if (indexOf.call(networks, 'sms') >= 0) {
        max--;
      }
      if (indexOf.call(networks, 'whatsapp') >= 0) {
        max--;
      }
      if (indexOf.call(networks, 'messenger') >= 0) {
        max--;
      }
      if (indexOf.call(networks, 'wechat') >= 0) {
        max--;
      }
      for (k = 0, len2 = $buttons.length; k < len2; k++) {
        $button = $buttons[k];
        $button.style.display = 'inline-block';
      }
      results = [];
      for (index = l = 0, len3 = $buttons.length; l < len3; index = ++l) {
        $button = $buttons[index];
        if ((ref1 = $button.getAttribute('data-network')) === 'sharethis' || ref1 === 'sms' || ref1 === 'messenger' || ref1 === 'whatsapp' || ref1 === 'wechat') {
          continue;
        }
        if (max-- > 0) {
          continue;
        }
        results.push($button.style.display = 'none');
      }
      return results;
    };
    st.addEventListener(window, 'resize', resize);
    fn = function ($button) {
      return st.addEventListener($button, 'click', function () {
        return st.share({
          channel_is_ssb: config.is_ssb,
          channels_displayed: JSON.stringify(config.networks),
          count_url: $el != null ? $el.getAttribute('data-count-url') : void 0,
          description: description || ($el != null ? $el.getAttribute('data-description') : void 0),
          image: image || ($el != null ? $el.getAttribute('data-image') : void 0),
          message: message || ($el != null ? $el.getAttribute('data-message') : void 0),
          network: $button.getAttribute('data-network'),
          share_url: $el != null ? $el.getAttribute('data-short-url') : void 0,
          subject: subject || $el.getAttribute('data-email-subject'),
          title: title || ($el != null ? $el.getAttribute('data-title') : void 0),
          url: url || ($el != null ? $el.getAttribute('data-url') : void 0),
          username: username || ($el != null ? $el.getAttribute('data-username') : void 0)
        });
      });
    };
    for (k = 0, len2 = $buttons.length; k < len2; k++) {
      $button = $buttons[k];
      fn($button);
    }
    if (show_total || labels === 'counts') {
      return st.loadCounts({
        url: url || ($el != null ? $el.getAttribute('data-url') : void 0)
      }, function (counts) {
        var l, len3, ref1, ref2, ref3, value;
        if (show_total) {
          if (((ref1 = counts['total']) != null ? ref1.value : void 0) > min_count) {
            $total_label.innerHTML = counts['total'].label;
            st.removeClass($total, 'st-hidden');
          } else {
            st.addClass($total, 'st-hidden');
          }
        }
        if (labels === 'counts') {
          for (l = 0, len3 = $buttons.length; l < len3; l++) {
            $button = $buttons[l];
            network = $button.getAttribute('data-network');
            ref2 = counts[network] || {}, label = ref2.label, value = ref2.value;
            if (label && value > min_count) {
              if ((ref3 = $button.querySelector('.st-label')) != null) {
                ref3.innerHTML = label;
              }
              st.removeClass($button, 'st-hide-label');
            } else {
              st.addClass($button, 'st-hide-label');
            }
          }
        }
        resize();
        setTimeout((function () {
          return st.removeClass($el, 'st-hidden');
        }), 10);
        return typeof onLoad === "function" ? onLoad() : void 0;
      });
    } else {
      resize();
      setTimeout((function () {
        return st.removeClass($el, 'st-hidden');
      }), 10);
      return typeof onLoad === "function" ? onLoad() : void 0;
    }
  };

}).call(this);

(function () {
  var st;

  st = window.__sharethis__;

  st.loader['video-share-buttons'] = function (config) {
    var alignment, container, networks, omit_class, onLoad, padding, radius, size, spacing;
    if (config == null) {
      config = {};
    }
    if (!config.enabled) {
      return;
    }
    alignment = config.alignment, container = config.container, omit_class = config.omit_class, onLoad = config.onLoad, padding = config.padding, networks = config.networks, radius = config.radius, size = config.size, spacing = config.spacing;
    if (networks == null) {
      networks = ['facebook', 'twitter', 'pinterest', 'email'];
    }
    if (omit_class == null) {
      omit_class = '';
    }
    if (padding == null) {
      padding = 10;
    }
    if (radius == null) {
      radius = 0;
    }
    if (size == null) {
      size = 40;
    }
    if (spacing == null) {
      spacing = 8;
    }
    st.checkClass = function (checkClass, el) {
    };
    return st.getEmbeds(function (el, type, url) {
      var $el, contAlign, id, inline_buttons, ref;
      if (type !== 'video') {
        return;
      }
      ref = st.newElement(el), $el = ref.$el, id = ref.id;
      if (omit_class) {
        if (st.hasClass(el.parentNode.parentNode, omit_class)) {
          return;
        }
        if (st.hasClass(el.parentNode, omit_class)) {
          return;
        }
      }
      st.addClass($el, 'st-video-share-buttons');
      $el.style.width = el.offsetWidth.toString() + 'px';
      $el.style.margin = '0';
      $el.style.padding = '0';
      if (el.tagName.toLowerCase() === 'blockquote') {
        $el.style.margin = 'auto';
      }
      $el.setAttribute('data-url', el.src);
      if (!st.is_ie) {
        contAlign = getComputedStyle(el.parentElement).textAlign;
        if ('center' === contAlign) {
          $el.style.margin = 'auto';
        }
      }
      el.parentNode.insertBefore($el, el.nextSibling);
      return inline_buttons = st.load('inline-share-buttons', {
        alignment: alignment,
        id: id,
        enabled: true,
        networks: networks,
        padding: padding,
        radius: radius,
        size: size,
        spacing: spacing,
        onLoad: function () {
          st.addClass($el, '');
          return typeof onLoad === "function" ? onLoad() : void 0;
        }
      });
    });
  };

}).call(this);

(function () {
  window.__sharethis__.md5 = "472c788ac75f26dc43bb445fb8c676b7";
})();
