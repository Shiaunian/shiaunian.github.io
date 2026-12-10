// 崗位勤務須知結構化資料（分流／前導／複查）
// 語法說明：
//   **文字** => 一般重點（深色粗體）
//   !!文字!! => 安全紅線／違規風險／緊急通報（紅字強調）
(function () {
  var CD_STANCHION_IMAGES = [
    'https://res.cloudinary.com/dcexvv7co/image/upload/v1770966435/C%E5%8D%8001_nqvndq.jpg',
    'https://res.cloudinary.com/dcexvv7co/image/upload/v1770966436/C%E5%8D%8002_jp8tj0.jpg',
    'https://res.cloudinary.com/dcexvv7co/image/upload/v1770966439/C%E5%8D%8003_ibgite.jpg',
    'https://res.cloudinary.com/dcexvv7co/image/upload/v1770966435/C%E5%8D%8004_iph0pr.jpg',
    'https://res.cloudinary.com/dcexvv7co/image/upload/v1770966436/C%E5%8D%8005_qmdvgi.jpg',
    'https://res.cloudinary.com/dcexvv7co/image/upload/v1770966435/C%E5%8D%8006_clfz9n.jpg',
    'https://res.cloudinary.com/dcexvv7co/image/upload/v1761874511/C%E5%8D%80%E4%BD%8D%E7%BD%AE%E6%93%BA%E6%94%BE01_nmzpwm.jpg',
    'https://res.cloudinary.com/dcexvv7co/image/upload/v1762906137/C%E5%8D%80%E4%BD%8D%E7%BD%AE%E6%93%BA%E6%94%BE02_ayp24a.jpg',
    'https://res.cloudinary.com/dcexvv7co/image/upload/v1762906139/C%E5%8D%80%E4%BD%8D%E7%BD%AE%E6%93%BA%E6%94%BE03_s9gqdb.jpg',
    'https://res.cloudinary.com/dcexvv7co/image/upload/v1762906137/C%E5%8D%80%E4%BD%8D%E7%BD%AE%E6%93%BA%E6%94%BE04_hmsbcv.jpg',
    'https://res.cloudinary.com/dcexvv7co/image/upload/v1770966532/D%E5%8D%8001_tnw9iu.jpg',
    'https://res.cloudinary.com/dcexvv7co/image/upload/v1770966533/D%E5%8D%8002_htc9ql.jpg',
    'https://res.cloudinary.com/dcexvv7co/image/upload/v1770966535/D%E5%8D%8003_ztjk8l.jpg',
    'https://res.cloudinary.com/dcexvv7co/image/upload/v1770966526/D%E5%8D%8004_iptkhv.jpg',
    'https://res.cloudinary.com/dcexvv7co/image/upload/v1770966526/D%E5%8D%8005_msfu3y.jpg',
    'https://res.cloudinary.com/dcexvv7co/image/upload/v1770966536/D%E5%8D%8006_io6cuh.jpg',
    'https://res.cloudinary.com/dcexvv7co/image/upload/v1770966527/D%E5%8D%8007_gyhpfr.jpg',
    'https://res.cloudinary.com/dcexvv7co/image/upload/v1770966528/D%E5%8D%8008_uw2zvw.jpg',
    'https://res.cloudinary.com/dcexvv7co/image/upload/v1770966536/D%E5%8D%8009_p4bict.jpg',
    'https://res.cloudinary.com/dcexvv7co/image/upload/v1770966526/D%E5%8D%8010_nzzcbx.jpg',
    'https://res.cloudinary.com/dcexvv7co/image/upload/v1770966527/D%E5%8D%8011_ifydqv.jpg',
    'https://res.cloudinary.com/dcexvv7co/image/upload/v1770966531/D%E5%8D%8012_b2lxvt.jpg',
    'https://res.cloudinary.com/dcexvv7co/image/upload/v1770966538/D%E5%8D%8013_agu7mo.jpg',
    'https://res.cloudinary.com/dcexvv7co/image/upload/v1776244718/D%E5%8D%8014_j8ircd.jpg',
    'https://res.cloudinary.com/dcexvv7co/image/upload/v1776244718/D%E5%8D%8015_rrencj.jpg',
    'https://res.cloudinary.com/dcexvv7co/image/upload/v1776244718/D%E5%8D%8016_xfizjr.jpg',
    'https://res.cloudinary.com/dcexvv7co/image/upload/v1776244718/D%E5%8D%8017_qwlovv.jpg'
  ];

  var FLOW_STANCHION_IMAGES = [
    'https://res.cloudinary.com/dcexvv7co/image/upload/v1761874511/C%E5%8D%80%E4%BD%8D%E7%BD%AE%E6%93%BA%E6%94%BE01_nmzpwm.jpg',
    'https://res.cloudinary.com/dcexvv7co/image/upload/v1762906137/C%E5%8D%80%E4%BD%8D%E7%BD%AE%E6%93%BA%E6%94%BE02_ayp24a.jpg',
    'https://res.cloudinary.com/dcexvv7co/image/upload/v1762906139/C%E5%8D%80%E4%BD%8D%E7%BD%AE%E6%93%BA%E6%94%BE03_s9gqdb.jpg',
    'https://res.cloudinary.com/dcexvv7co/image/upload/v1762906137/C%E5%8D%80%E4%BD%8D%E7%BD%AE%E6%93%BA%E6%94%BE04_hmsbcv.jpg',
    'https://res.cloudinary.com/dcexvv7co/image/upload/v1770966538/D%E5%8D%8013_agu7mo.jpg',
    'https://res.cloudinary.com/dcexvv7co/image/upload/v1776244718/D%E5%8D%8014_j8ircd.jpg',
    'https://res.cloudinary.com/dcexvv7co/image/upload/v1776244718/D%E5%8D%8015_rrencj.jpg',
    'https://res.cloudinary.com/dcexvv7co/image/upload/v1776244718/D%E5%8D%8016_xfizjr.jpg',
    'https://res.cloudinary.com/dcexvv7co/image/upload/v1776244718/D%E5%8D%8017_qwlovv.jpg'
  ];

  window.POST_GUIDE_DATA = {
    flow: {
      id: 'flow',
      label: '分流',
      summary: {
        badge: '3 秒快速定位',
        title: '分流核心任務與底線',
        lead: '守住入口第一道關卡：區分手檢、收卡與轉機旅客並平均導流，提醒提前拋棄檢疫物，突發狀況第一時間回報線上與主管。',
        bullets: [
          '!!安全紅線：分流旁紅龍一律關好!!，避免人員從後方直接穿過（忘記關會受懲處）。',
          '**動線原則**：未持卡與散客走中間道（由 2 線優先接），開中間道前必先無線電通知線上。',
          '!!交接底線：換哨必點交密錄器、卡片、手機、異動班機與電 Bar!!（交接不實罰值分流一個月）。'
        ]
      },
      groups: [
        {
          title: '旅客分流與動線',
          items: [
            {
              label: '平均分散與逐一收卡',
              text: '引導手檢旅客時務必**平均分散到各線**；收識別卡時**一個一個收**，避免漏收。'
            },
            {
              label: '掌握班機與迷路引導',
              text: '熟記當下要接的班機，主動提醒旅客提前拋棄檢疫物；遇到一航迷路旅客給予正確方向引導。'
            },
            {
              scenario: '未持卡／散客',
              text: '一律走**中間走道**，由 **2 線優先接**；同時超過 1 組時由 **1 線協助消化**；剛關線 2 線尚未就位時，先由 1 線協助處理。'
            },
            {
              scenario: '開中間道放行前',
              text: '!!一律先用無線電通知同仁再拉紅龍!!；除電動車與收卡旅客外，需等前一組離開或站定位再放下一組。'
            },
            {
              scenario: '非疫區未持卡／持卡走紅線',
              text: '非疫區旅客未持卡需走中間道進入手檢區；持卡卻想走紅線者一樣須手檢。若 **3 線排隊已明顯超過宣導大聲公**，遇收卡旅客沒卡可確認機票後放行；其餘良性勸導走手檢並提醒下次記得領卡。'
            },
            {
              scenario: '轉機旅客',
              text: '若沒有要先入境，引導至**最近的轉機安檢**。'
            },
            {
              scenario: '嬰兒車／行李推車',
              text: '單人嬰兒車走 **1、2 線**，雙人嬰兒車走**中間道**；行李推車走 **3 線**（丟在工作區請旅客推走即可，不必特地攔下）。'
            },
            {
              scenario: '免稅店貨車',
              text: '現場有收卡旅客時，請貨車走正常走道，防止撞到旅客或破壞紅龍。'
            },
            {
              scenario: '航空公司換卡／UA 換卡',
              text: '航空公司換卡須**親自點交（一箱換一箱、無蓋換無蓋）**，忙碌時請對方稍後再領；月底最後一天或月初第一天遇 **UA 換卡**，記得請對方簽立**UA 簽收單**。'
            }
          ]
        },
        {
          title: '機組、工作人員與貴賓動線',
          items: [
            {
              scenario: '離峰（開 3 線）遇疫區機組',
              text: '疫區機組需手檢；**先確認各線人數再分配**（不要直接就問 2 線）。若線內過多，先詢問機組能否改走 2 線，**務必收到回覆再放行**。'
            },
            {
              scenario: '尖峰（開 4 線）遇疫區機組',
              text: '!!疫區機組一律整組走中間道!!，由 **1、2 線一起接**，放行前同樣先確認各線人數。'
            },
            {
              scenario: '機場工作人員／空輪椅',
              text: '除帶貴賓的官員外，工作人員一律走**綠線或中間道**；推空輪椅一律走**中間道**，不聽勸請回報主管。'
            },
            {
              scenario: '員工證件被遮住',
              text: '!!如有員工從分流通過且證件被遮住，務必落實確認工作證!!。'
            },
            {
              scenario: '持外交部工作證入境',
              text: '視同持卡旅客，引導走**綠線**。',
              viewer: {
                label: '查看工作證',
                title: '工作證',
                images: ['https://res.cloudinary.com/dcexvv7co/image/upload/v1758586720/%E5%A4%96%E4%BA%A4%E9%83%A8%E5%B7%A5%E4%BD%9C%E8%AD%89_zrx3wh.jpg']
              }
            },
            {
              scenario: '貴賓（八八八）',
              text: '仍依非洲豬瘟高低風險國家規定辦理，高官特殊禮遇會事前通知；現場遇任何需禮遇貴賓，!!一律先電話告知主管!!。'
            }
          ]
        },
        {
          title: '人潮門檻與人力支援',
          items: [
            {
              scenario: '排隊超過規定距離',
              text: '立即開啟**「等待 10 分鐘」廣播**。'
            },
            {
              scenario: '4 線全開且排隊超過兩邊免稅店',
              text: '視狀況立刻通報檢疫櫃檯!!啟動 666!!（由防檢櫃檯請助理支援），並於**分流拒檢欄註明撥打時間**。'
            },
            {
              label: '分流 2／分流 3 機動支援',
              text: '**分流 2** 屬機動人力，無須留在分流區時回線上支援各線複查；需支援時呼叫 **分流 3** 協助引導與看機票，**分流 2、3 切勿定點站立**。',
              viewer: {
                label: '查看上哨說明',
                title: '引導旅客及看機票',
                images: ['https://res.cloudinary.com/dcexvv7co/image/upload/v1758586720/%E4%B8%8A%E5%93%A8%E6%99%82%E9%96%93%E6%9B%B4%E6%96%B0_bnt1a8.jpg']
              }
            }
          ]
        },
        {
          title: '現場安全與危機應對',
          items: [
            {
              label: '紅龍封閉底線',
              text: '!!分流旁邊的紅龍一律關起來!!，避免有人從後面走過去（忘記關會獲得隨機大禮包，請務必留意）。'
            },
            {
              scenario: '旅客受傷',
              text: '第一個發現者立刻上前關心詢問是否需要協助，並馬上!!通報 61999!!。'
            },
            {
              scenario: '旅客拒檢',
              text: '!!由分流 1 跟監旅客至海關!!，分流同仁互相協助。'
            },
            {
              scenario: '現場發生旅客爭執',
              text: '配戴密錄器人員主動靠近旅客附近，!!協助蒐集現場證據!!，不要站著發呆。'
            },
            {
              scenario: '救護車通過',
              text: '**有鳴笛**（去程通常會鳴笛）可優先通過；**未鳴笛**則視為一般車輛，比照一般車輛流程處理。'
            }
          ]
        },
        {
          title: '設備使用、充電與換哨交接',
          items: [
            {
              label: '分流兩支手機分工',
              text: '**分流機（背面標示 C/D 區）**：供訊息聯繫櫃檯、撥打電話與查閱航班；**公務機**：專供網路給監視器，!!除了打電話外其他功能皆不可使用!!。手機須與夜班確實交接。',
              viewer: {
                label: '手機與密錄器說明',
                title: '分流手機使用說明',
                images: [
                  'https://res.cloudinary.com/dcexvv7co/image/upload/v1758586720/%E6%92%A5%E6%89%93%E9%9B%BB%E8%A9%B1_sow4r0.jpg',
                  'https://res.cloudinary.com/dcexvv7co/image/upload/v1758586720/%E8%A8%8A%E6%81%AF%E8%81%B6%E7%B5%A1%E6%9F%9C%E5%8F%B0%E6%95%99%E5%AD%B8_vhky1k.jpg',
                  'https://res.cloudinary.com/dcexvv7co/image/upload/v1774761125/%E5%AF%86%E9%8C%84%E5%99%A8_buwqy5.jpg'
                ]
              }
            },
            {
              label: '每日早班確認公務機與電 Bar',
              text: '確認手機 **WiFi 已關閉**、基地台與手機網路保持開啟；確認**電 Bar（充電站）**有無顯示 **DC**，若無顯示請**長壓 DC 鍵 3 秒**開啟。',
              viewer: {
                label: '電 Bar 操作說明',
                title: '電Bar操作說明',
                images: [
                  'https://res.cloudinary.com/dcexvv7co/image/upload/v1772242843/%E9%9B%BBBar%E6%93%8D%E4%BD%9C%E8%AA%AA%E6%98%8E_q5lyi3.jpg',
                  'https://res.cloudinary.com/dcexvv7co/image/upload/v1758586720/%E4%BD%BF%E7%94%A8%E6%95%99%E5%AD%B8_bmofn3.jpg'
                ]
              }
            },
            {
              label: '分流充電項目',
              text: '分流機 ×1、基地台 ×1、分流用大聲公 ×1、小蜜蜂 ×1、分流用無線電 ×1。C/D 區使用電 Bar 充電，!!若沒電請立即回報主管更換!!。'
            },
            {
              label: '換哨／下哨交接',
              text: '!!務必第一時間交接卡片、密錄器、檢查手機、確認異動班機與電 Bar 是否正常!!，並隨時整理工作環境（!!交接不實罰值分流一個月!!）。'
            }
          ]
        },
        {
          title: '環境整潔與清消分工',
          items: [
            {
              label: '棄置桶與紅龍歸位',
              text: '棄置桶檢疫物達**八分滿**時，以**透明垃圾袋**放於一旁替代；分流區紅龍須依各區標準擺放。',
              viewer: {
                label: 'CD 紅龍擺放',
                title: 'CD紅龍擺放位置',
                images: FLOW_STANCHION_IMAGES
              }
            },
            {
              label: '備勤室消毒水',
              text: '每哨下哨由分流噴備勤室消毒水；消毒水固定由 **B 哨分流**補充，留意低位線。',
              viewer: {
                label: '查看低位線',
                title: '分流噴消毒水',
                images: ['https://res.cloudinary.com/dcexvv7co/image/upload/v1758586720/%E6%B6%88%E6%AF%92%E6%B0%B4%E4%BD%8E%E4%BD%8D%E7%B7%9A_c0nawn.jpg']
              }
            },
            {
              label: '分流 2 清潔責任區',
              text: 'C 區後方檢疫桶及灰色櫃子、D 區後方檢疫桶由各哨分流 2 清潔。',
              viewer: {
                label: '查看灰色櫃子',
                title: '灰色櫃子',
                images: ['https://res.cloudinary.com/dcexvv7co/image/upload/v1759809221/%E5%A4%A7%E9%95%B7%E6%AB%83_mfxexh.jpg']
              }
            },
            {
              label: '電風扇清潔與懲罰分流 2',
              text: 'D 區電風扇每週一由該哨分流 2 清潔（C 區由 X 光負責）；備勤室電風扇由 **C 哨分流 2** 清潔。若有懲罰分流 2，**A 哨分流 2** 區域全數由懲罰人員負責。',
              viewer: {
                label: '查看清消區域',
                title: '清消區域',
                images: ['https://res.cloudinary.com/dzj7ghbf6/image/upload/v1760403699/%E8%9E%A2%E5%B9%95%E6%93%B7%E5%8F%96%E7%95%AB%E9%9D%A2_2025-10-14_085102_jym0tt.png']
              }
            }
          ]
        }
      ],
      glossary: {
        title: '新手常用術語與代號速查',
        viewer: {
          label: '代號圖表',
          title: '代號圖表',
          images: ['https://res.cloudinary.com/dcexvv7co/image/upload/v1762302516/%E5%B0%8D%E8%AC%9B%E6%A9%9F%E5%91%BC%E5%8F%AB%E8%AA%AA%E6%98%8E_xyfdzu.jpg']
        },
        terms: [
          { term: '拐拐', meaning: '走中間道的旅客（散客、未持卡等）' },
          { term: '兩九五', meaning: '上廁所' },
          { term: '八八八', meaning: '貴賓（遇特殊禮遇必先電聯主管）' },
          { term: '啟動 666', meaning: '4 線全開且排隊超長時，請防檢櫃檯派助理支援' },
          { term: '電 Bar（電霸）', meaning: 'C/D 區行動充電站，需確認顯示 DC 才有供電' }
        ]
      }
    },

    guide: {
      id: 'guide',
      label: '前導',
      summary: {
        badge: '3 秒快速定位',
        title: '前導核心任務與底線',
        lead: '守在 X 光機入口，一次接一位旅客並安全放上行李，任何特殊物品與 X 光保持雙向回報確認。',
        bullets: [
          '!!安全底線：輕拿輕放旅客行李!!，送入 X 光機勿用力過猛，並留意防旅客（尤其孩童）撞到桌角。',
          '!!溝通底線：異常狀況必告知 X 光，對方回報也要口頭答覆確認!!，避免漏接訊息。',
          '**動線原則**：一次只接一位旅客，兩位旅客行李中間必放空盆隔開。'
        ]
      },
      groups: [
        {
          title: '標準作業與放行李規範',
          items: [
            {
              label: '輕拿輕放與背帶整理',
              text: '!!務必輕拿輕放旅客行李!!，送進 X 光機時勿過度用力，善待公司與旅客物品；包包已平放時，稍微收整背帶避免露出盆外即可。'
            },
            {
              label: '一次接一位與安全距離',
              text: '請下一位旅客於 **黃線（4 線為最後一根圓柱）** 後稍等；!!留意旅客勿撞到桌角（特別是小朋友）!!。行動不便者可由家屬協助，旅客提不動時主動幫忙搬運。'
            },
            {
              label: '空盆區隔與即時補盆',
              text: '兩位旅客行李中間須放**空盆**避免混淆；盆子及時補充，避免疊過高倒塌。'
            },
            {
              label: '無拉鍊袋子擺放方向',
              text: '採**「開口大的朝自己、開口小的朝 X 光」**擺放，並留意袋內是否有貴重物品提醒 X 光。',
              viewer: {
                label: '查看範例',
                title: '查看範例',
                images: [
                  'https://res.cloudinary.com/dcexvv7co/image/upload/v1759805114/%E6%93%BA%E6%94%BE_%E9%96%8B%E5%8F%A3%E8%99%95_unwnzl.jpg',
                  'https://res.cloudinary.com/dcexvv7co/image/upload/v1760414381/%E6%93%BA%E6%94%BE_%E9%96%8B%E5%8F%A3%E8%99%9501_bimmxe.jpg'
                ]
              }
            },
            {
              label: '行李箱把手與吊牌',
              text: '行李箱**把手朝 X 光**，避免吊牌或吊飾碰到輸送帶；掛繩過長時**事先告知 X 光**。'
            },
            {
              label: '與 X 光雙向確認',
              text: '遇已收卡、骨灰、未過 X 光包包、包內有食物等皆須告知 X 光；!!X 光回報任何事項也務必答覆，讓雙方確認收到!!。'
            }
          ]
        },
        {
          title: '特殊物品與旅客情境',
          items: [
            {
              scenario: '腰包／外套內小包',
              text: '繫在皮帶上的腰包或須脫外套才取下的小包，一律請旅客往前走，告知 X 光由**複查手檢**。'
            },
            {
              scenario: '電動行李箱',
              text: '請旅客**關閉電源**往前走，告知 X 光由**複查手檢**。'
            },
            {
              scenario: '旅客抱骨灰罈',
              text: '確認證明文件後，告知 X 光**「旅客手中是家人，已看過證明」**，其餘行李照常過 X 光。'
            },
            {
              scenario: '攜帶寵物',
              text: '寵物!!無須過 X 光機!!；有證明請出示，無證明請往前走，!!無論有無證明都必告知 X 光「旅客手上有寵物」!!。'
            }
          ]
        },
        {
          title: '中間道調度與各線前導分工',
          items: [
            {
              scenario: '未持卡／散客（中間道）',
              text: '走中間道由 **2 線優先接**；同時超過 1 組時由 1 線協助消化；剛關線 2 線尚未就位時，由 1 線先處理。'
            },
            {
              scenario: '電動車旅客',
              text: '除寰宇外，該手檢旅客搭電動車仍須手檢。**開 3 線時**請車開到 4 線由 4 線手檢；**已開 4 線時**同樣開到 4 線，以**車上成人數 × 3** 為等待人數。'
            },
            {
              scenario: '機組人員走中間道',
              text: '**接完 6 位旅客再接機組**，一律由 **1、2 線一起接**（行李順序：**大 → 中 → 小**）。'
            },
            {
              scenario: '收卡旅客爆量',
              text: '加開 **2 線收卡**，非收卡旅客請回原隊伍排隊；有車子來時，待手檢旅客離開後再暫停收卡片刻。',
              viewer: {
                label: '查看 2 線位置',
                title: '收卡爆量 2線位置',
                images: ['https://res.cloudinary.com/dcexvv7co/image/upload/v1774484710/%E6%94%B6%E5%8D%A1%E7%88%86%E9%87%8F_gearxf.jpg']
              }
            },
            {
              label: '1 線前導',
              text: '只要開線即須播放大聲公宣導；**以 2 線為主並與 2 線前導配合**，互相支援（如拐拐、電動車）避免堵塞。'
            },
            {
              label: '2 線前導',
              text: '中間道輪椅以**總人數 × 3** 為等待人數（4X 或主管在場可交其處理）；與 1 線互相支援。手檢航班結束巡視花台整潔，下班前將 **C/D 區 4 線電風扇歸位**。',
              viewer: {
                label: '電風扇位置',
                title: 'D區電風扇位置',
                images: ['https://res.cloudinary.com/dcexvv7co/image/upload/v1773105354/D%E5%8D%804X%E9%9B%BB%E9%A2%A8%E6%89%87_%E6%93%BA%E6%94%BE%E4%BD%8D%E7%BD%AE_bzftk1.jpg']
              }
            },
            {
              label: '3 線前導（A 哨）',
              text: '早上勤教由 **A 哨 3 線前導**推手推車上 D 區。'
            },
            {
              scenario: '機場工作人員／空輪椅',
              text: '除帶貴賓官員外，工作人員一律走綠線或中間道；推空輪椅一律走中間道，不聽勸請回報主管。'
            }
          ]
        },
        {
          title: '危機應對、紅龍整理與交接',
          items: [
            {
              scenario: '旅客受傷',
              text: '第一個發現者立刻上前關心詢問是否需要協助，並馬上!!通報 61999!!。'
            },
            {
              scenario: '旅客拒檢',
              text: '立即!!通知 X 光協助!!。'
            },
            {
              label: 'C/D 區紅龍整理',
              text: '紅龍擺放請依各區標準執行。',
              viewer: {
                label: 'CD 紅龍擺放',
                title: 'CD紅龍擺放位置',
                images: CD_STANCHION_IMAGES
              }
            },
            {
              label: '換哨／下哨交接',
              text: '換哨或下哨時!!處理檢疫物!!，並將垃圾清理至指定棄置桶。'
            }
          ]
        }
      ],
      glossary: {
        title: '前導常用名詞小筆記',
        terms: [
          { term: '拐拐', meaning: '從中間道過來的旅客（未持卡、散客等）' },
          { term: '黃線／圓柱', meaning: '下一位旅客等候線（4 線以最後一根圓柱為界）' },
          { term: '等待人數 × 3', meaning: '電動車成人數或輪椅總人數乘以 3，用來估算保留接檢空檔' }
        ]
      }
    },

    review: {
      id: 'review',
      label: '複查',
      summary: {
        badge: '3 秒快速定位',
        title: '複查核心任務與底線',
        lead: '配合 X 光進行一對一行李開箱查驗與檢疫宣導，守住接觸行李、手套衛生、檢疫處置與現場紀律。',
        bullets: [
          '!!接觸底線：務必在旅客面前才能碰行李，且每檢查一位都在旅客面前換新手套!!。',
          '!!檢疫底線：無成分標示食品勿剝開看!!；棄置檢疫物須!!確實分類並破壞包裝!!。',
          '!!紀律底線：上哨不可帶手機!!；遇拒檢由當下複查跟監至海關，換哨必交接剪刀與膠帶。'
        ]
      },
      groups: [
        {
          title: '行李檢查與檢疫物處理',
          items: [
            {
              label: '承接檢查與拒檢公告',
              text: '隨時留意 X 光通知，第一時間詢問旅客是否方便受檢；若旅客不願意檢查，!!出示豬瘟疫區檢查公告!!。'
            },
            {
              label: '等齊行李、一對一作業',
              text: '等該旅客全部行李到齊後，再一起移至最後一張桌子；採**一對一檢查**（非必要協助者請離），不同旅客行李間保持距離避免拿錯。'
            },
            {
              label: '旅客面前觸碰與換手套',
              text: '!!務必在旅客面前才能觸碰行李!!；每檢查一位旅客就更換一次手扒雞手套，且須!!在旅客面前更換!!。'
            },
            {
              scenario: '盆子裡放有宣導 DM',
              text: '直接詢問旅客：**「請問裡面沒有帶到含肉製品、新鮮水果嗎？」**確認沒有後，將盆子裡的 DM 遞給旅客做宣導。'
            },
            {
              scenario: '食品無成分標示',
              text: '!!不要剝開看!!，直接跟旅客確認成分並進行宣導即可。'
            },
            {
              scenario: '查獲不確定物品／自願拋棄',
              text: '先詢問身邊同事，若現場無人可判定，請旅客帶至**檢疫櫃檯**詢問。如旅客自願拋棄，須請旅客**簽名並於檢疫物登記本註明**，丟棄時確實!!分類並破壞包裝!!。'
            }
          ]
        },
        {
          title: '作業動線、收盆與特殊情境',
          items: [
            {
              label: '站位禮儀與收盆分工',
              text: '第二、三位以後複查勿擋住桌子影響第一位動線；**一律由複二搬盆子**（勿疊太高），後方同仁除非明顯來不及，否則不要一直幫忙收盆。'
            },
            {
              label: '自收空盆與追回遺留行李',
              text: '自己接的旅客**空盆自己收**（勿留給下一位複查）；發現旅客沒拿行李時，由**當下複查立刻去追**，下一位視情況遞補，不要站在後面發呆。'
            },
            {
              scenario: '拐拐（中間道）旅客行李',
              text: '一律由接的人拉到最後，**超過 3 件以上**再交下一位接手（!!每人僅兩次機會，未落實者收假一天!!）。'
            },
            {
              scenario: '電動車經過',
              text: '旅客快檢查完或正在收拾時，協助處理完讓旅客先走；若才剛要打開檢查，先請旅客迴避車輛。'
            },
            {
              label: '狀況回報與密錄器配戴',
              text: '旅客有任何狀況（拒檢、回頭處理檢疫物、轉機等）即時回報 X 光；每條線由**複二配戴密錄器**，請詳讀使用規範。',
              viewer: {
                label: '密錄器規範',
                title: '密錄器使用規範',
                images: [
                  'https://res.cloudinary.com/dcexvv7co/image/upload/v1774761125/%E5%AF%86%E9%8C%84%E5%99%A8_buwqy5.jpg',
                  'https://res.cloudinary.com/dcexvv7co/image/upload/v1775443368/%E9%85%8D%E6%88%B4%E4%BD%8D%E7%BD%AE_epnmo8.jpg'
                ]
              }
            },
            {
              scenario: '帶旅客經移民署公務門至檢疫櫃檯',
              text: '自動通關沒人走自動通關；人數多時走公務門旁護照查驗（**只能帶一位**，其餘走一般通道）。'
            },
            {
              scenario: '機場工作人員／空輪椅',
              text: '除帶貴賓官員外，工作人員一律走綠線或中間道；推空輪椅一律走中間道，不聽勸回報主管。'
            }
          ]
        },
        {
          title: '危機應對與旅客申訴',
          items: [
            {
              scenario: '旅客受傷',
              text: '第一個發現者立刻上前關心詢問是否需要協助，並馬上!!通報 61999!!。'
            },
            {
              scenario: '旅客拒檢',
              text: '!!由當下的複查跟監至海關!!，複查同仁彼此協助。'
            },
            {
              scenario: '旅客主動提出申訴',
              text: '先請旅客移至旁邊桌子（**「消毒桶」那張桌子**）填寫意見單。'
            }
          ]
        },
        {
          title: '各線複查專屬任務',
          items: [
            {
              label: '1 線複一（1-1）',
              text: '負責擺放及回收**百寶袋**（1-1 不在現場時請同線同仁協助注意）；所有分流需要使用的物品交由分流自行充電。',
              viewer: {
                label: '百寶袋回收清單',
                title: 'CD區百寶袋回收',
                images: [
                  'https://res.cloudinary.com/dcexvv7co/image/upload/v1775209901/D%E5%8D%80%E7%99%BE%E5%AF%B6%E8%A2%8B_oxfqqt.jpg',
                  'https://res.cloudinary.com/dcexvv7co/image/upload/v1775209901/C%E5%8D%80%E7%99%BE%E5%AF%B6%E8%A2%8B_xepfcz.jpg',
                  'https://res.cloudinary.com/dcexvv7co/image/upload/v1775209901/4X_%E8%B7%9F%E7%9B%A3%E6%8B%8D%E7%85%A7%E6%89%8B%E6%A9%9F_zklxje.jpg'
                ]
              }
            },
            {
              label: '1 線複二（1-2）',
              text: '!!上哨不能攜帶手機!!，每次上哨前記得在群組回報手機（主管在現場直接報備）；!!切勿放錯、點錯手機，違者值勤分流 2!!。'
            },
            {
              label: '2 線複一（2-1）',
              text: '運送檢疫物至檢疫櫃檯，**A、B 班於 12:30 先整理檢疫物**；清運紀錄表寫完後放最下面，最上面保持新的一頁。'
            },
            {
              label: '2 線複二（2-2）消毒毯',
              text: '**雙數 30 分**由各哨 2-2 執行（2-2 不在由 2-1 代執行）；噴灑時**面向入境旅客**。!!一律採霧狀噴灑!!（損壞回報），靠近手檢區噴濕一點、靠近發燒站稍微乾一點；!!C 區噴完務必簽名，避免罰款!!。'
            }
          ]
        },
        {
          title: '紅龍整理與換哨交接',
          items: [
            {
              label: 'C/D 區紅龍整理',
              text: '紅龍擺放請依各區標準執行。',
              viewer: {
                label: 'CD 紅龍擺放',
                title: 'CD紅龍擺放位置',
                images: CD_STANCHION_IMAGES
              }
            },
            {
              label: '換哨／下哨交接清單',
              text: '換哨必交接!!剪刀、膠帶!!；換哨與下哨皆須**清空手套桶**；**4-2** 與夜班交接循環扇遙控器（置於**四線後方收納盒**）。'
            }
          ]
        }
      ],
      glossary: {
        title: '複查常用代稱小筆記',
        terms: [
          { term: '1-1／1-2／2-1／2-2／4-2', meaning: '「線別－複查順位」，例如 2-2 代表第 2 線複查二' },
          { term: '拐拐', meaning: '走中間道的旅客，接手者須拉到最後（逾 3 件才交棒）' },
          { term: '雙數 30 分', meaning: '08:30、10:30、12:30 等雙數整點的 30 分執行消毒毯噴灑' }
        ]
      }
    }
  };
})();
