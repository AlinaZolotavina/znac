import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import CVs from "../components/CVs";
import { mockApi } from "../../../test/mockApi";

jest.mock("../../../shared/utils/api", () => ({
  __esModule: true,
  default: jest.requireActual("../../../test/mockApi").mockApi,
}));

const api = mockApi;

describe("CV editing", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("saves edited CV fields and updates its card without reloading the list", async () => {
    const cv = {
      _id: "65a000000000000000000001",
      language: "en",
      title: "Frontend Developer",
      url: "https://example.com/old-cv",
    };
    const updatedCV = {
      ...cv,
      title: "Senior Frontend Developer",
      url: "https://example.com/new-cv",
    };
    api.getCVs.mockResolvedValue([cv]);
    api.editCV.mockResolvedValue(updatedCV);

    render(<CVs currentUser={{ role: "admin" }} />);

    const card = await screen.findByText("Frontend Developer");
    const cardItem = card.closest("li");
    fireEvent.click(
      within(cardItem).getByRole("button", { name: "Edit Frontend Developer" }),
    );

    fireEvent.change(screen.getByPlaceholderText("Title"), {
      target: { value: updatedCV.title },
    });
    fireEvent.change(screen.getByPlaceholderText("URL"), {
      target: { value: updatedCV.url },
    });
    fireEvent.click(screen.getByRole("button", { name: "Save" }));

    await waitFor(() =>
      expect(api.editCV).toHaveBeenCalledWith(cv._id, {
        title: updatedCV.title,
        url: updatedCV.url,
      }),
    );
    expect(await screen.findByText(updatedCV.title)).toBeInTheDocument();
    expect(
      within(cardItem).getByRole("link", { name: "Download" }),
    ).toHaveAttribute("href", updatedCV.url);
    expect(api.getCVs).toHaveBeenCalledTimes(1);
  });
});
