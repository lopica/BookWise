"use client";

import {
  Avatar,
  Badge,
  Button,
  Card,
  ConfigProvider,
  Flex,
  Menu,
  Typography,
} from "antd";
import Layout, { Content, Footer, Header } from "antd/es/layout/layout";
import Sider from "antd/es/layout/Sider";
import { ReactNode } from "react";
import "@styles/main.scss";
import Image from "next/image";
import HomeIcon from "@icons/home.svg";
import AllUserIcon from "@icons/profile-2user.svg";
import AllBookIcon from "@icons/book.svg";
import BorrowRequestsIcon from "@icons/bookmark-2.svg";
import AccountRequestsIcon from "@icons/user.svg";
import { useRouter } from "next/navigation";

const layout = ({ children }: { children: ReactNode }) => {
  const router = useRouter();

  const items = [
    {
      name: "Home",
      icon: <HomeIcon />,
    },
    {
      name: "All Users",
      icon: <AllUserIcon />,
    },
    {
      name: "All Books",
      icon: <AllBookIcon />,
    },
    {
      name: "Borrow Requests",
      icon: <BorrowRequestsIcon />,
    },
    {
      name: "Account Requests",
      icon: <AccountRequestsIcon />,
    },
  ].map((item) => ({
    key: item.name,
    icon: item.icon,
    label: item.name,
    onClick: () => router.push("#"),
  }));
  return (
    <ConfigProvider
      theme={{
        components: {
          Layout: {
            bodyBg: "#f8f8ff",
            headerBg: "#f8f8ff",
            siderBg: "#fff",
            footerBg: "#f8f8ff",
            triggerColor: "#25388C",
          },
          Menu: {
            itemSelectedColor: "#fff",
            itemSelectedBg: "#25388C",
            itemMarginInline: 0,
            // itemPaddingInline: 40,
          },
          Card: {
            bodyPadding: 0,
          },
          Badge: {
            dotSize: 12,
          },
        },
      }}
    >
      <Layout style={{ minHeight: "100svh" }}>
        <Sider breakpoint="lg" collapsedWidth="0" width={288}>
          <Flex
            justify="space-between"
            vertical
            style={{ padding: "1.6rem 1.6rem 0 1.6rem", height: "100%" }}
          >
            <div>
              <Flex align="center" gap="small" style={{ padding: "2rem 0" }}>
                <Image src="/logo.svg" alt="logo" width={32} height={32} />
                <Typography.Text
                  style={{
                    color: "#25388C",
                    fontSize: "2.6rem",
                    fontWeight: "bold",
                  }}
                >
                  BookWise
                </Typography.Text>
              </Flex>
              <div className="divider"></div>
              <Menu
                mode="inline"
                defaultSelectedKeys={["1"]}
                items={items}
                style={{ border: 0 }}
                inlineIndent={12}
              />
            </div>
            <Card
              variant="borderless"
              style={{
                marginBottom: "4rem",
                borderRadius: "62px",
                border: "1px solid #EDF1F1",
                padding: "0.8rem 1.2rem",
              }}
            >
              <Flex align="center" justify="space-between" gap="small">
                <Flex gap="small" align="center">
                  <Badge dot status="success" offset={[-5, 30]}>
                    <Avatar size="large" icon={<AccountRequestsIcon />} />
                  </Badge>
                  <Flex vertical>
                    <Typography.Text strong>Adrian Hajdin</Typography.Text>
                    <Typography.Text type="secondary" ellipsis>
                      adrian@jsmastery.pro
                    </Typography.Text>
                  </Flex>
                </Flex>
                <Button color="default" variant="link">
                  <Image
                    src="/logout.svg"
                    alt="logout icon"
                    height={24}
                    width={24}
                  />
                </Button>
              </Flex>
            </Card>
            {/* <Button
              color="default"
              variant="text"
              
            >
              
            </Button> */}
          </Flex>
        </Sider>
        <Layout>
          {/* <Header style={{ padding: 0, background: colorBgContainer }} /> */}
          <Header style={{ padding: 0 }} />
          <Content style={{ margin: "24px 16px 0" }}>
            <div
              style={{
                padding: 24,
                minHeight: 360,
                //   background: colorBgContainer,
                //   borderRadius: borderRadiusLG,
              }}
            >
              {children}
            </div>
          </Content>
          <Footer style={{ textAlign: "center" }}>
            Ant Design ©{new Date().getFullYear()} Created by Ant UED
          </Footer>
        </Layout>
      </Layout>
    </ConfigProvider>
  );
};

export default layout;
