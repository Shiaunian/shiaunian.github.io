// X光視窗結構化資料
// 語法說明：
//   **文字** => 一般重點（高對比粗體）
//   !!文字!! => 安全紅線／關鍵操作／緊急通報（紅字強調）
(function () {
  window.XRAY_GUIDE_DATA = {
    summary: {
      badge: '3 秒快速定位',
      title: 'X光勤務核心原則',
      lead: 'X光拉行李請注意後面的狀況，不是一直送行李。是否需要檢查請迅速果斷判斷，水瓶、行李吊牌等資訊不應完全依靠前導，請增加自己的應變能力。',
      bullets: [
        '!!桌上有空盆第一件事就是收空盆!!，有空就協助搬盆，拉旅客行李務必小心防刮傷。',
        '與前導互相配合，任何一方告知事項（如拐拐、包包有食物等），!!雙方都要回應一下!!確認收到。',
        '2X 未開 2 線時為**機動 X光**，!!需隨時注意分流與線上狀況!!；開 3 條線且 2 線 X 不在時，!!由 3 線 X 負責配戴密錄器!!。',
        '遇旅客受傷立即通報 !!61999!!，第一位發現者馬上上前關心詢問協助。'
      ]
    },
    groups: [
      {
        title: '行李與線內作業',
        items: [
          {
            label: '收空盆與搬盆',
            text: '桌上有空盆第一件事就是!!收空盆!!，如果有空就協助搬盆。'
          },
          {
            label: '拉行李防刮傷',
            text: '小心拉旅客的行李，以防刮傷旅客的行李。'
          },
          {
            label: '機動 X光（2X）隨時補位',
            text: '2X 在沒開 2 線的時候屬於**機動 X光**，!!需隨時注意分流與線上狀況!!，及時給予協助。'
          },
          {
            label: '分流 2 支援與返線調度',
            text: '分流除了正常需要分流 2 的狀況（如手檢、非手檢同時出現），其餘時候如分流 1 提出需要支援，!!由機動 X光視情況決定是否有需要派分流 2 去支援!!；分流 2 是否需要回來線上也同上。'
          },
          {
            label: '後方空間與防卡箱',
            text: '檢查行李時記得，**後方有空間就往後移動**；如 X光發現後方還有空間，也麻煩提醒複查往後，避免行李卡住。'
          },
          {
            label: '拐拐與機組人員放行原則',
            subItems: [
              '只要**機動 X光（目前是 2X）**是閒置的，**拐拐優先給 2X 處理**。',
              '**開 3 條線時**：因拐拐不用在前面等候，分流先詢問是否可以一起放行；如選擇多組一起放，由 **2X 視拐拐組數及現場人力配置**決定需要幾位複查。',
              '**機組人員**：優先由 **X2 一人獨立作業**，如需複查再請一位複查幫忙。'
            ]
          }
        ]
      },
      {
        title: '前導協作與通報',
        items: [
          {
            label: '與前導雙向回應確認',
            text: 'X光跟前導要互相配合，任何一方要告知任何事（例如拐拐或是包包有食物等等），!!雙方都要回應一下!!，確認彼此有收到訊息。'
          },
          {
            label: '密錄器配戴規範',
            text: '哨上已提供密錄器，!!若開 3 條線時，2 線 X 不在則由 3 線 X 負責配戴密錄器!!。',
            viewer: {
              label: '詳細內容',
              title: '密錄器使用規範',
              images: [
                'https://res.cloudinary.com/dcexvv7co/image/upload/v1774761125/%E5%AF%86%E9%8C%84%E5%99%A8_buwqy5.jpg',
                'https://res.cloudinary.com/dcexvv7co/image/upload/v1775443368/%E9%85%8D%E6%88%B4%E4%BD%8D%E7%BD%AE_epnmo8.jpg'
              ]
            }
          }
        ]
      },
      {
        title: '特殊規範與清消收尾',
        items: [
          {
            label: '【肉品採樣】',
            subItems: [
              '每日 **2–3 件**，由 **2 線 X光**負責記錄!!日期、地區、航班!!；標籤及 10 號夾鏈袋暫存於 **4 線檢疫桶**。',
              '為確保採樣品質與作業效率，請各位 X光人員在進行肉品採樣時，!!務必遵守以下規範!!。'
            ],
            viewer: {
              label: '查看',
              title: '肉品採樣規範',
              images: [
                'https://res.cloudinary.com/dcexvv7co/image/upload/v1760918312/%E8%82%89%E5%93%81%E6%8E%A1%E6%A8%A3%E8%A6%8F%E7%AF%84_zq84mc.jpg'
              ]
            }
          },
          {
            label: '【機場工作人員】',
            text: '除了帶貴賓的官員以外，機場工作人員一律走**綠線或中間道**；推空輪椅一律走**中間道**，如不聽勸，請**回報給主管**知道。'
          },
          {
            label: '【危機應對】',
            text: '看到有旅客受傷就立馬通報 !!61999!!，第一個發現旅客受傷的人，請立馬上前關心詢問是否需要協助。'
          },
          {
            label: '【C.D紅龍整理】',
            text: 'C、D 區紅龍擺放標準請參考圖片。',
            viewer: {
              label: '查看',
              title: 'CD紅龍擺放位置',
              images: [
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
              ]
            }
          },
          {
            label: '【B哨下班清消】',
            text: '打掃由各線 X光落實檢查／監督（請參閱備勤室公佈欄）。',
            subItems: [
              '**B2 分流**：微波爐下!!三個櫃子都要確認!!。',
              '**3 線檢查重點**：督導旁櫃子與裡面都要檢查，還有書架是否有移開擦拭；冰箱裡門旁與底部抽屜，檢查是否有擦拭。',
              '**4 線檢查重點**：手機架、門旁邊鏡子，確認是否有擦拭。'
            ]
          }
        ]
      }
    ]
  };
})();
