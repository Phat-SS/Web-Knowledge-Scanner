# WeCRM
- URL: `/settings/global-settings/organisation-groups/90`
- Scanned: 2026-12-10T10:29:42.877Z · status: **ok** · verified locators: 21/330
- Wait for: `.ant-spin-spinning` detached and GET `/_packages/importmap.json`, `/identity/sessions/current`, `/core/version/latest`, `/notification-hub/commons/user-notifi-center`, `/identity/user-profile`, `/dealer/appearance-setting`, `/identity/self/operations`, `/dealer/sms/unread-count`, `/notification-hub/notifications/unread-count`, `/identity/users/%7Bid%7D/dealerships-v2`, `/core/dealer-groups/%7Bn%7D`, `/notification-hub/notifications/ws-ticket`, `/core/common/dealer-groups`

## Form controls
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| Name | text | required max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Name\"]) input:not([type=hidden])")` |
| Parent Group | text | disabled max=150 |  | `page.locator(".ant-form-item:has(label[title=\"Parent Group\"]) input:not([type=hidden])")` |
| Search here | text |  |  | `page.getByPlaceholder("Search here", { exact: true }).nth(0) /* POSITIONAL: 2 matches */` |
| checkbox:input@card | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(4) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#2 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(5) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#3 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(6) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#4 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(7) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#5 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(8) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#6 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(9) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#7 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(10) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#8 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(11) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#9 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(12) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#10 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(13) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#11 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(14) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#12 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(15) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#13 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(16) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#14 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(17) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#15 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(18) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#16 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(19) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#17 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(20) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#18 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(21) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#19 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(22) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#20 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(23) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#21 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(24) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#22 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(25) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#23 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(26) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#24 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(27) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#25 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(28) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#26 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(29) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#27 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(30) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#28 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(31) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#29 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(32) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#30 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(33) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#31 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(34) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#32 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(35) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#33 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(36) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#34 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(37) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#35 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(38) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#36 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(39) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#37 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(40) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#38 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(41) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#39 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(42) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#40 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(43) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#41 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(44) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#42 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(45) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#43 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(46) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#44 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(47) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#45 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(48) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#46 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(49) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#47 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(50) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#48 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(51) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#49 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(52) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#50 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(53) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#51 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(54) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#52 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(55) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#53 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(56) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#54 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(57) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#55 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(58) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#56 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(59) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#57 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(60) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#58 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(61) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#59 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(62) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#60 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(63) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#61 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(64) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#62 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(65) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#63 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(66) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#64 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(67) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#65 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(68) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#66 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(69) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#67 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(70) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#68 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(71) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#69 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(72) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#70 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(73) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#71 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(74) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#72 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(75) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#73 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(76) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#74 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(77) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#75 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(78) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#76 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(79) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#77 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(80) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#78 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(81) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#79 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(82) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#80 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(83) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#81 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(84) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#82 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(85) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#83 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(86) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#84 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(87) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#85 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(88) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#86 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(89) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#87 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(90) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#88 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(91) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#89 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(92) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#90 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(93) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#91 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(94) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#92 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(95) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#93 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(96) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#94 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(97) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#95 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(98) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#96 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(99) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#97 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(100) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#98 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(101) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#99 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(102) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#100 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(103) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#101 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(104) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#102 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(105) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#103 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(106) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#104 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(107) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#105 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(108) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#106 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(109) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#107 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(110) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#108 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(111) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#109 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(112) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#110 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(113) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#111 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(114) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#112 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(115) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#113 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(116) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#114 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(117) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#115 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(118) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#116 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(119) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#117 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(120) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#118 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(121) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#119 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(122) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#120 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(123) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#121 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(124) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#122 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(125) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#123 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(126) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#124 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(127) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#125 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(128) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#126 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(129) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#127 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(130) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#128 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(131) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#129 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(132) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#130 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(133) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#131 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(134) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#132 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(135) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#133 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(136) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#134 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(137) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#135 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(138) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#136 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(139) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#137 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(140) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#138 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(141) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#139 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(142) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#140 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(143) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#141 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(144) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#142 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(145) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#143 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(146) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#144 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(147) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#145 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(148) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#146 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(149) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#147 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(150) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#148 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(151) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#149 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(152) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#150 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(153) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#151 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(154) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#152 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(155) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#153 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(156) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#154 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(157) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#155 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(158) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#156 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(159) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#157 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(160) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#158 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(161) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#159 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(162) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#160 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(163) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#161 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(164) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#162 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(165) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#163 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(166) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#164 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(167) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#165 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(168) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#166 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(169) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#167 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(170) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#168 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(171) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#169 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(172) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#170 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(173) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#171 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(174) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#172 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(175) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#173 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(176) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#174 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(177) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#175 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(178) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#176 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(179) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#177 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(180) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#178 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(181) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#179 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(182) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#180 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(183) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#181 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(184) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#182 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(185) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#183 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(186) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#184 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(187) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#185 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(188) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#186 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(189) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#187 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(190) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#188 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(191) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#189 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(192) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#190 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(193) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#191 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(194) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#192 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(195) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#193 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(196) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#194 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(197) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#195 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(198) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#196 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(199) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#197 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(200) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#198 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(201) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#199 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(202) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#200 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(203) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#201 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(204) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#202 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(205) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#203 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(206) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#204 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(207) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#205 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(208) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#206 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(209) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#207 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(210) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#208 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(211) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#209 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(212) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#210 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(213) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#211 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(214) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#212 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(215) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#213 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(216) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#214 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(217) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#215 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(218) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#216 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(219) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#217 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(220) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#218 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(221) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#219 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(222) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#220 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(223) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#221 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(224) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#222 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(225) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#223 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(226) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#224 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(227) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#225 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(228) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#226 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(229) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#227 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(230) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#228 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(231) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#229 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(232) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#230 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(233) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#231 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(234) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#232 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(235) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#233 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(236) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#234 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(237) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#235 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(238) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#236 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(239) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#237 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(240) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#238 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(241) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#239 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(242) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#240 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(243) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#241 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(244) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#242 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(245) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#243 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(246) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#244 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(247) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#245 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(248) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#246 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(249) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#247 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(250) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#248 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(251) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#249 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(252) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#250 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(253) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#251 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(254) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#252 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(255) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#253 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(256) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#254 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(257) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#255 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(258) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#256 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(259) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#257 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(260) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#258 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(261) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#259 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(262) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#260 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(263) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#261 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(264) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#262 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(265) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#263 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(266) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#264 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(267) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#265 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(268) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#266 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(269) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#267 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(270) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#268 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(271) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#269 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(272) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#270 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(273) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#271 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(274) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#272 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(275) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#273 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(276) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#274 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(277) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#275 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(278) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#276 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(279) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#277 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(280) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#278 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(281) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#279 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(282) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#280 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(283) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#281 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(284) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#282 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(285) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#283 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(286) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#284 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(287) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#285 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(288) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#286 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(289) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#287 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(290) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#288 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(291) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#289 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(292) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#290 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(293) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#291 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(294) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#292 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(295) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#293 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(296) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#294 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(297) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#295 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(298) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#296 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(299) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#297 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(300) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#298 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(301) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#299 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(302) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#300 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(303) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#301 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(304) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#302 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(305) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#303 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(306) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#304 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(307) /* POSITIONAL: 311 matches */` |
| checkbox:input@card#305 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(308) /* POSITIONAL: 311 matches */` |
| Search here | text |  |  | `page.getByPlaceholder("Search here", { exact: true }).nth(1) /* POSITIONAL: 2 matches */` |
| checkbox:input@card#306 | checkbox |  |  | `page.locator("input:not([type=hidden])").nth(310) /* POSITIONAL: 311 matches */` |

## Buttons
| Name | Kind | Flags | Options | Locator (verified unique) |
|---|---|---|---|---|
| right-circle | button |  |  | `page.getByRole("button", { name: "right-circle" })` |
| right | button | disabled primary |  | `page.getByRole("button", { name: "right" }).nth(1) /* POSITIONAL: 2 matches */` |
| left | button | disabled primary |  | `page.getByRole("button", { name: "left" })` |
| Cancel | button | disabled |  | `page.getByRole("button", { name: "Cancel", exact: true })` |
| Save | button | primary |  | `page.getByRole("button", { name: "Save", exact: true })` |

## API calls observed
- GET `/_packages/importmap.json` → 200
- GET `/identity/sessions/current` → 200
- POST `/g/collect` → 204 ?v&tid&gtm&_p&gcd&npa&dma&_eu&ae&cid&frm&ngs&pscdl&rcb&sr&uaa&uab&uafvl&uam&uamb&uap&uapv&uaw&ul&_s&tag_exp&sid&sct&seg&dl&dt&en&epn.percent_scrolled&tfd&_ee&_et
- GET `/core/version/latest` → 200
- GET `/notification-hub/commons/user-notifi-center` → 200
- GET `/identity/user-profile` → 200
- GET `/dealer/appearance-setting` → 200
- GET `/identity/self/operations` → 200
- GET `/dealer/sms/unread-count` → 200
- POST `/identity/activity` → 200
- GET `/notification-hub/notifications/unread-count` → 200
- GET `/identity/users/%7Bid%7D/dealerships-v2` → 200 ?page&pageSize
- GET `/core/dealer-groups/%7Bn%7D` → 200
- GET `/notification-hub/notifications/ws-ticket` → 200
- GET `/core/common/dealer-groups` → 200

## Warnings
- unverified_interactive:309
