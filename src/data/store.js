export const tourData = {
  initialRoom: "room1_1",

  rooms: {
    // ========== 1-QAVAT (3 xona) ==========
    room1_1: {
      id: "room1_1",
      title: "1-Qavat: 1-xona",
      img: "/floor1/1.jpg",
      floor: 1,
      hotspots: [
        {
          id: 1,
          to: "room1_2",
          position: [15, -4, 10],
          text: "🚪 2-xonaga",
        },
        {
          id: 2,
          to: "room2_1",
          position: [0, 8, 12],
          text: "⬆️ 2-qavatga",
        },
      ],
    },
    room1_2: {
      id: "room1_2",
      title: "1-Qavat: 2-xona",
      img: "/floor1/2.jpg",
      floor: 1,
      hotspots: [
        {
          id: 1,
          to: "room1_1",
          position: [-15, -4, 10],
          text: "🚪 1-xonaga",
        },
        {
          id: 2,
          to: "room1_3",
          position: [15, -4, 10],
          text: "🚪 3-xonaga",
        },
      ],
    },
    room1_3: {
      id: "room1_3",
      title: "1-Qavat: 3-xona",
      img: "/floor1/3.jpg",
      floor: 1,
      hotspots: [
        {
          id: 1,
          to: "room1_2",
          position: [-15, -4, 10],
          text: "🚪 2-xonaga",
        },
      ],
    },

    // ========== 2-QAVAT (3 xona) ==========
    room2_1: {
      id: "room2_1",
      title: "2-Qavat: 1-xona",
      img: "/floor2/1.jpg",
      floor: 2,
      hotspots: [
        {
          id: 1,
          to: "room2_2",
          position: [15, -4, 10],
          text: "🚪 2-xonaga",
        },
        {
          id: 2,
          to: "room1_1",
          position: [0, -8, -12],
          text: "⬇️ 1-qavatga",
        },
        {
          id: 3,
          to: "room3_1",
          position: [0, 8, 12],
          text: "⬆️ 3-qavatga",
        },
      ],
    },
    room2_2: {
      id: "room2_2",
      title: "2-Qavat: 2-xona",
      img: "/floor2/2.jpg",
      floor: 2,
      hotspots: [
        {
          id: 1,
          to: "room2_1",
          position: [-15, -4, 10],
          text: "🚪 1-xonaga",
        },
        {
          id: 2,
          to: "room2_3",
          position: [15, -4, 10],
          text: "🚪 3-xonaga",
        },
      ],
    },
    room2_3: {
      id: "room2_3",
      title: "2-Qavat: 3-xona",
      img: "/floor2/3.jpg",
      floor: 2,
      hotspots: [
        {
          id: 1,
          to: "room2_2",
          position: [-15, -4, 10],
          text: "🚪 2-xonaga",
        },
      ],
    },

    // ========== 3-QAVAT (3 xona) ==========
    room3_1: {
      id: "room3_1",
      title: "3-Qavat: 1-xona",
      img: "/floor3/1.jpg",
      floor: 3,
      hotspots: [
        {
          id: 1,
          to: "room3_2",
          position: [15, -4, 10],
          text: "🚪 2-xonaga",
        },
        {
          id: 2,
          to: "room2_1",
          position: [0, -8, -12],
          text: "⬇️ 2-qavatga",
        },
      ],
    },
    room3_2: {
      id: "room3_2",
      title: "3-Qavat: 2-xona",
      img: "/floor3/2.jpg",
      floor: 3,
      hotspots: [
        {
          id: 1,
          to: "room3_1",
          position: [-15, -4, 10],
          text: "🚪 1-xonaga",
        },
        {
          id: 2,
          to: "room3_3",
          position: [15, -4, 10],
          text: "🚪 3-xonaga",
        },
      ],
    },
    room3_3: {
      id: "room3_3",
      title: "3-Qavat: 3-xona",
      img: "/floor3/3.jpg",
      floor: 3,
      hotspots: [
        {
          id: 1,
          to: "room3_2",
          position: [-15, -4, 10],
          text: "🚪 2-xonaga",
        },
      ],
    },
  },
};
