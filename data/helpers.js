window.QUIZ_DATA = window.QUIZ_DATA || { exams: {} };
window.QUIZ_DATA.exams = window.QUIZ_DATA.exams || {};

// Helper rút gọn để dựng câu hỏi (cùng schema với de1.js)
window.QH = {
  p1: function (d, num, topic, question, options, answer, kid, trap, o) {
    o = o || {};
    return {
      id: "d" + d + "-p1-c" + num, part: 1, num: num, topic: topic,
      question: question, image: o.image || null, options: options, answer: answer,
      explain: { kid: kid, kid_extra: o.kid_extra || "", formula: o.formula || "", steps: o.steps || [], trap: trap || "" },
      note: o.note || ""
    };
  },
  p2: function (d, num, topic, question, statements, answer, kids, kid, o) {
    o = o || {};
    var keys = ["a", "b", "c", "d"];
    var items = {};
    keys.forEach(function (k, i) { items[k] = { kid: kids[i] }; });
    return {
      id: "d" + d + "-p2-c" + num, part: 2, num: num, topic: topic,
      question: question, image: o.image || null, table: o.table || null,
      statements: statements.map(function (t, i) { return { key: keys[i], text: t }; }),
      answer: answer,
      explain: { kid: kid, kid_extra: o.kid_extra || "", formula: o.formula || "", steps: o.steps || [], trap: o.trap || "" },
      explain_items: items,
      note: o.note || ""
    };
  },
  p3: function (d, num, topic, question, answer, unit, hint, tol, kid, steps, o) {
    o = o || {};
    return {
      id: "d" + d + "-p3-c" + num, part: 3, num: num, topic: topic,
      question: question, image: o.image || null, answer: answer, unit: unit,
      rounding_hint: hint, tolerance: tol,
      explain: { kid: kid, kid_extra: o.kid_extra || "", formula: o.formula || "", steps: steps || [], trap: o.trap || "" },
      note: o.note || ""
    };
  }
};
